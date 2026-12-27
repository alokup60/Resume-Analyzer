import crypto from "node:crypto";
import path from "node:path";
import {
  DeleteObjectCommand,
  GetObjectCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { env } from "../../config/env.js";
import { AppError } from "../../shared/errors/AppError.js";

export interface UploadResumeObjectInput {
  userId: string;
  fileName: string;
  contentType: string;
  contentBase64?: string;
}

export interface StoredObjectMetadata {
  storageKey: string;
  provider: "local" | "r2";
}

let cachedR2Client: S3Client | null = null;

function isR2Configured(): boolean {
  return env.STORAGE_PROVIDER === "r2";
}

function getR2Client(): S3Client {
  if (cachedR2Client) return cachedR2Client;
  cachedR2Client = new S3Client({
    region: "auto",
    endpoint: env.STORAGE_ENDPOINT,
    ...(env.R2_ACCESS_KEY_ID && env.R2_SECRET_ACCESS_KEY
      ? {
          credentials: {
            accessKeyId: env.R2_ACCESS_KEY_ID,
            secretAccessKey: env.R2_SECRET_ACCESS_KEY,
          },
        }
      : {}),
  });
  return cachedR2Client;
}

/**
 * Storage provider abstraction isolating object upload/deletion between Cloudflare R2 (S3-compatible)
 * and local metadata fallback.
 */
export const storageAdapter = {
  buildObjectKey(userId: string, originalFileName: string): { storageKey: string } {
    const baseName = path.basename(originalFileName).replace(/[^a-zA-Z0-9._-]/g, "_");
    const uniquePrefix = crypto.randomUUID();
    return {
      storageKey: `resumes/${userId}/${uniquePrefix}-${baseName}`,
    };
  },

  async uploadResume(input: UploadResumeObjectInput): Promise<StoredObjectMetadata> {
    const { storageKey } = this.buildObjectKey(input.userId, input.fileName);

    if (!isR2Configured()) {
      return { storageKey, provider: "local" };
    }

    if (!env.STORAGE_BUCKET || !env.STORAGE_ENDPOINT) {
      throw new AppError(
        "STORAGE_BUCKET and STORAGE_ENDPOINT must be configured for Cloudflare R2 uploads.",
        500,
      );
    }

    if (!input.contentBase64) {
      throw new AppError("File content is required when uploading to Cloudflare R2.", 400);
    }

    try {
      const client = getR2Client();
      await client.send(
        new PutObjectCommand({
          Bucket: env.STORAGE_BUCKET,
          Key: storageKey,
          Body: Buffer.from(input.contentBase64, "base64"),
          ContentType: input.contentType,
        }),
      );
      return { storageKey, provider: "r2" };
    } catch {
      throw new AppError("Failed to upload resume to Cloudflare R2. Please retry.", 502);
    }
  },

  async deleteResumeObject(storageKey: string): Promise<void> {
    if (!isR2Configured() || !env.STORAGE_BUCKET || !env.STORAGE_ENDPOINT) {
      return;
    }

    try {
      const client = getR2Client();
      await client.send(
        new DeleteObjectCommand({
          Bucket: env.STORAGE_BUCKET,
          Key: storageKey,
        }),
      );
    } catch {
      throw new AppError("Failed to remove resume object from Cloudflare R2.", 502);
    }
  },

  async getSignedDownloadUrl(
    storageKey: string,
    fileName: string,
    expiresInSeconds = 300,
  ): Promise<string> {
    if (!isR2Configured() || !env.STORAGE_BUCKET || !env.STORAGE_ENDPOINT) {
      throw new AppError("Signed downloads require Cloudflare R2 storage to be enabled.", 400);
    }

    try {
      const client = getR2Client();
      const command = new GetObjectCommand({
        Bucket: env.STORAGE_BUCKET,
        Key: storageKey,
        ResponseContentDisposition: `inline; filename="${fileName.replace(/["\\\r\n]/g, "_")}"`,
      });
      return await getSignedUrl(client, command, { expiresIn: expiresInSeconds });
    } catch {
      throw new AppError("Failed to generate resume download link.", 502);
    }
  },
};

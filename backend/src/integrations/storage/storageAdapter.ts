import crypto from "node:crypto";
import path from "node:path";
import { DeleteObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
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
  provider: "local" | "s3";
}

let cachedS3Client: S3Client | null = null;

function isS3Configured(): boolean {
  return env.STORAGE_PROVIDER === "aws" || env.STORAGE_PROVIDER === "s3";
}

function getS3Client(): S3Client {
  if (cachedS3Client) return cachedS3Client;
  cachedS3Client = new S3Client({
    region: env.AWS_REGION,
    ...(env.AWS_ACCESS_KEY_ID && env.AWS_SECRET_ACCESS_KEY
      ? {
          credentials: {
            accessKeyId: env.AWS_ACCESS_KEY_ID,
            secretAccessKey: env.AWS_SECRET_ACCESS_KEY,
          },
        }
      : {}),
  });
  return cachedS3Client;
}

/**
 * Storage provider abstraction isolating object upload/deletion between AWS S3 and local fallback.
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

    if (!isS3Configured()) {
      return { storageKey, provider: "local" };
    }

    if (!env.STORAGE_BUCKET) {
      throw new AppError("STORAGE_BUCKET must be configured for AWS S3 uploads.", 500);
    }

    if (!input.contentBase64) {
      throw new AppError("File content is required when uploading to S3 storage.", 400);
    }

    try {
      const client = getS3Client();
      await client.send(
        new PutObjectCommand({
          Bucket: env.STORAGE_BUCKET,
          Key: storageKey,
          Body: Buffer.from(input.contentBase64, "base64"),
          ContentType: input.contentType,
          ServerSideEncryption: "AES256",
        }),
      );
      return { storageKey, provider: "s3" };
    } catch {
      throw new AppError("Failed to upload resume to object storage. Please retry.", 502);
    }
  },

  async deleteResumeObject(storageKey: string): Promise<void> {
    if (!isS3Configured() || !env.STORAGE_BUCKET) {
      return;
    }

    try {
      const client = getS3Client();
      await client.send(
        new DeleteObjectCommand({
          Bucket: env.STORAGE_BUCKET,
          Key: storageKey,
        }),
      );
    } catch {
      throw new AppError("Failed to remove resume object from storage.", 502);
    }
  },
};

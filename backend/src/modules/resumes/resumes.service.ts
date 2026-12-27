import { AppError } from "../../shared/errors/AppError.js";
import { storageAdapter } from "../../integrations/storage/storageAdapter.js";
import { extractResumeText } from "./resumeTextExtractor.js";
import { resumesRepository } from "./resumes.repository.js";
import type { ResumeDocument } from "./resumes.model.js";
import type { ResumeDTO, ResumeExtensionLabel } from "./resumes.types.js";

function formatSize(bytes: number): string {
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function getExtensionLabel(fileName: string): ResumeExtensionLabel | null {
  const lower = fileName.trim().toLowerCase();
  if (lower.endsWith(".pdf")) return "PDF";
  if (lower.endsWith(".docx")) return "DOCX";
  if (lower.endsWith(".doc")) return "DOC";
  return null;
}

/**
 * Verifies file magic bytes rather than trusting browser filename or Content-Type alone.
 */
function verifyMagicHeader(extension: ResumeExtensionLabel, contentBase64: string): void {
  const buffer = Buffer.from(contentBase64, "base64");
  if (buffer.length < 4) {
    throw new AppError("Uploaded resume file appears corrupted or too small.", 400);
  }

  if (extension === "PDF") {
    const header = buffer.subarray(0, 5).toString("ascii");
    if (!header.startsWith("%PDF-")) {
      throw new AppError("File content does not match a valid PDF header.", 400);
    }
    return;
  }

  if (extension === "DOCX") {
    // ZIP container signature PK\x03\x04
    const isZip =
      buffer[0] === 0x50 && buffer[1] === 0x4b && buffer[2] === 0x03 && buffer[3] === 0x04;
    if (!isZip) {
      throw new AppError("File content does not match a valid DOCX archive.", 400);
    }
    return;
  }

  // Legacy .doc OLE compound document signature D0 CF 11 E0
  const isOle =
    buffer[0] === 0xd0 && buffer[1] === 0xcf && buffer[2] === 0x11 && buffer[3] === 0xe0;
  if (!isOle) {
    throw new AppError("File content does not match a valid DOC document.", 400);
  }
}

const CONTENT_TYPE_BY_EXTENSION: Record<ResumeExtensionLabel, string> = {
  PDF: "application/pdf",
  DOC: "application/msword",
  DOCX: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
};

function toResumeDTO(doc: ResumeDocument): ResumeDTO {
  return {
    id: doc._id.toString(),
    fileName: doc.fileName,
    extensionLabel: doc.extensionLabel,
    fileType: doc.fileType,
    sizeBytes: doc.sizeBytes,
    sizeLabel: formatSize(doc.sizeBytes),
    status: doc.status,
    createdAt: doc.createdAt.toISOString(),
  };
}

export const resumesService = {
  async listResumes(userId: string): Promise<ResumeDTO[]> {
    const docs = await resumesRepository.findByUserId(userId);
    return docs.map(toResumeDTO);
  },

  async createResume(
    userId: string,
    input: {
      fileName: string;
      sizeBytes: number;
      contentBase64?: string;
      extractedText?: string;
    },
  ): Promise<ResumeDTO> {
    const extensionLabel = getExtensionLabel(input.fileName);
    if (!extensionLabel) {
      throw new AppError("Unsupported file format. Allowed formats: PDF, DOC, DOCX.", 400);
    }

    if (input.contentBase64) {
      verifyMagicHeader(extensionLabel, input.contentBase64);
    }

    const { storageKey } = await storageAdapter.uploadResume({
      userId,
      fileName: input.fileName,
      contentType: CONTENT_TYPE_BY_EXTENSION[extensionLabel],
      contentBase64: input.contentBase64,
    });

    let extractedText = input.extractedText?.trim() ?? "";
    if (!extractedText && input.contentBase64) {
      extractedText = await extractResumeText(extensionLabel, input.contentBase64);
    }

    const created = await resumesRepository.create({
      userId,
      fileName: input.fileName,
      extensionLabel,
      fileType: extensionLabel === "PDF" ? "PDF" : "DOC",
      sizeBytes: input.sizeBytes,
      storageKey,
      extractedText,
    });

    return toResumeDTO(created);
  },

  async deleteResume(userId: string, resumeId: string): Promise<void> {
    const deleted = await resumesRepository.deleteByIdForUser(resumeId, userId);
    if (!deleted) {
      throw new AppError("Resume not found.", 404);
    }
    await storageAdapter.deleteResumeObject(deleted.storageKey);
  },

  async getDownloadUrl(
    userId: string,
    resumeId: string,
  ): Promise<{ url: string; fileName: string; expiresInSeconds: number }> {
    const resume = await resumesRepository.findByIdForUser(resumeId, userId);
    if (!resume) {
      throw new AppError("Resume not found.", 404);
    }
    const expiresInSeconds = 300;
    const url = await storageAdapter.getSignedDownloadUrl(
      resume.storageKey,
      resume.fileName,
      expiresInSeconds,
    );
    return { url, fileName: resume.fileName, expiresInSeconds };
  },
};

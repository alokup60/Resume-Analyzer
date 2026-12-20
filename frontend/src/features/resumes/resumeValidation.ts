export const ALLOWED_RESUME_EXTENSIONS = [".pdf", ".doc", ".docx"] as const;

export const MAX_RESUME_SIZE_BYTES = 10 * 1024 * 1024;

const ALLOWED_RESUME_MIME_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);

export type ResumeExtensionLabel = "PDF" | "DOC" | "DOCX";
export type ResumeFileType = "PDF" | "DOC";

export interface SelectedResumeFile {
  id?: string;
  name: string;
  sizeLabel: string;
  meta: string;
  extensionLabel: ResumeExtensionLabel;
  fileType: ResumeFileType;
  source: "upload" | "saved";
  file?: File;
}

export type ResumeValidationResult =
  { valid: true; resume: SelectedResumeFile } | { valid: false; error: string };

export function formatFileSize(bytes: number): string {
  if (bytes < 1024 * 1024) {
    const kb = Math.max(1, Math.round(bytes / 1024));
    return `${kb} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function getResumeExtensionLabel(fileName: string): ResumeExtensionLabel | null {
  const lower = fileName.trim().toLowerCase();
  if (lower.endsWith(".pdf")) return "PDF";
  if (lower.endsWith(".docx")) return "DOCX";
  if (lower.endsWith(".doc")) return "DOC";
  return null;
}

/**
 * Validates user-selected resume files before upload preview.
 * Note: server-side validation remains authoritative per feature security boundaries.
 */
export function validateResumeFile(file: File): ResumeValidationResult {
  const extensionLabel = getResumeExtensionLabel(file.name);
  if (!extensionLabel) {
    return {
      valid: false,
      error: "Unsupported file format. Please upload a PDF, DOC, or DOCX resume.",
    };
  }

  if (file.type && !ALLOWED_RESUME_MIME_TYPES.has(file.type)) {
    return {
      valid: false,
      error: "The selected file type does not match a supported PDF or Word resume.",
    };
  }

  if (file.size <= 0) {
    return {
      valid: false,
      error: "The selected file is empty. Please choose a valid resume document.",
    };
  }

  if (file.size > MAX_RESUME_SIZE_BYTES) {
    return {
      valid: false,
      error: "File exceeds the 10 MB limit. Please upload a smaller PDF or Word document.",
    };
  }

  return {
    valid: true,
    resume: {
      name: file.name,
      sizeLabel: formatFileSize(file.size),
      meta: "Ready to upload",
      extensionLabel,
      fileType: extensionLabel === "PDF" ? "PDF" : "DOC",
      source: "upload",
      file,
    },
  };
}

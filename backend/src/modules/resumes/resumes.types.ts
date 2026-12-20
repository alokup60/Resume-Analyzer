export type ResumeExtensionLabel = "PDF" | "DOC" | "DOCX";
export type ResumeFileType = "PDF" | "DOC";
export type ResumeProcessingStatus = "completed" | "failed";

export interface ResumeDTO {
  id: string;
  fileName: string;
  extensionLabel: ResumeExtensionLabel;
  fileType: ResumeFileType;
  sizeBytes: number;
  sizeLabel: string;
  status: ResumeProcessingStatus;
  createdAt: string;
}

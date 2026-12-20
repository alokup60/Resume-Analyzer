import type { SelectedResumeFile } from "../resumes/resumeValidation.ts";
import type { AnalysisOverviewRecord } from "./AnalysisOverviewPage.tsx";

export type AnalysisWorkflowPhase = "setup" | "review" | "processing" | "error" | "result";

export interface AnalysisDraftInput {
  resume: SelectedResumeFile;
  targetRole: string;
  jobDescription: string;
}

export interface SavedResumeOption {
  id: string;
  name: string;
  sizeLabel: string;
  meta: string;
  extensionLabel: "PDF" | "DOC" | "DOCX";
  fileType: "PDF" | "DOC";
}

export const PRESET_TARGET_ROLES: readonly string[] = [
  "Frontend Developer",
  "Full Stack Developer",
  "Backend Developer",
  "Data Analyst",
  "Product Manager",
];

export const SAVED_RESUME_OPTIONS: readonly SavedResumeOption[] = [
  {
    id: "saved-1",
    name: "Alex_Morgan_Resume.pdf",
    sizeLabel: "1.8 MB",
    meta: "Uploaded 2 days ago",
    extensionLabel: "PDF",
    fileType: "PDF",
  },
  {
    id: "saved-2",
    name: "Alex_Morgan_Frontend_CV.docx",
    sizeLabel: "1.4 MB",
    meta: "Uploaded last week",
    extensionLabel: "DOCX",
    fileType: "DOC",
  },
];

/**
 * Typed feature workflow boundary for submitting an explicit user-confirmed analysis.
 * Resolves a structured preview record until backend /api/v1/analyses endpoints are implemented.
 */
export async function submitAnalysisDraft(
  draft: AnalysisDraftInput,
): Promise<AnalysisOverviewRecord> {
  await new Promise((resolve) => setTimeout(resolve, 600));

  const formattedDate = new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date());

  return {
    id: String(Math.floor(10 + Math.random() * 89)),
    fileName: draft.resume.name,
    fileType: draft.resume.fileType,
    targetRole: draft.targetRole,
    created: formattedDate,
    status: "Completed",
    score: draft.jobDescription.trim().length > 40 ? 82 : 76,
  };
}

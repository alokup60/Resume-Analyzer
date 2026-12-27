import { readFileAsBase64, resumesApi } from "../resumes/resumesApi.ts";
import type { SelectedResumeFile } from "../resumes/resumeValidation.ts";
import { analysesApi } from "./analysesApi.ts";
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
  "React Developer",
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
    meta: "Sample saved resume",
    extensionLabel: "PDF",
    fileType: "PDF",
  },
  {
    id: "saved-2",
    name: "Alex_Morgan_Frontend_CV.docx",
    sizeLabel: "1.4 MB",
    meta: "Sample saved resume",
    extensionLabel: "DOCX",
    fileType: "DOC",
  },
];

/**
 * Uploads any newly selected local file via /api/v1/resumes (or uses existing persisted resume ID)
 * and submits an explicit user-confirmed evaluation via /api/v1/analyses.
 */
export async function submitAnalysisDraft(
  draft: AnalysisDraftInput,
): Promise<AnalysisOverviewRecord> {
  let resumeId = draft.resume.id;

  if (!resumeId || resumeId.startsWith("saved-")) {
    const contentBase64 = draft.resume.file ? await readFileAsBase64(draft.resume.file) : undefined;

    const { resume } = await resumesApi.createResume({
      fileName: draft.resume.name,
      sizeBytes: draft.resume.file?.size ?? 1024,
      contentBase64,
      extractedText: draft.jobDescription ? `${draft.resume.name} ${draft.jobDescription}` : "",
    });
    resumeId = resume.id;
  }

  const { analysis } = await analysesApi.createAnalysis({
    resumeId,
    targetRole: draft.targetRole,
    jobDescription: draft.jobDescription,
  });

  return {
    id: analysis.id,
    resumeId: analysis.resumeId,
    fileName: analysis.fileName,
    fileType: analysis.fileType,
    targetRole: analysis.targetRole,
    created: analysis.created,
    status: analysis.status,
    score: analysis.score,
    summary: analysis.summary,
    strengths: analysis.strengths,
    improvements: analysis.improvements,
    skills: analysis.skills,
  };
}

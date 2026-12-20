import type { EvaluatedSkillItem } from "../../integrations/ai/analysisEvaluator.js";

export type AnalysisStatus = "Completed" | "Processing" | "Failed";

export interface AnalysisSnapshotDTO {
  id: string;
  resumeId: string;
  fileName: string;
  fileType: "PDF" | "DOC";
  targetRole: string;
  jobDescription: string;
  status: AnalysisStatus;
  score: number | null;
  summary: string;
  strengths: string[];
  improvements: string[];
  skills: EvaluatedSkillItem[];
  created: string;
  createdAt: string;
}

export interface DashboardSummaryDTO {
  totalAnalyses: number;
  completedCount: number;
  inProgressCount: number;
  failedCount: number;
}

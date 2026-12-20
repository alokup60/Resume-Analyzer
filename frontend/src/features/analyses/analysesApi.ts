import { apiRequest } from "../../services/api/apiClient.ts";

export type SkillCategory =
  "Matched" | "Partially Matched" | "Missing Evidence" | "Unclear Evidence";

export type ProficiencyLevel = "Beginner" | "Intermediate" | "Advanced" | "Insufficient Evidence";

export interface EvaluatedSkillItem {
  name: string;
  category: SkillCategory;
  proficiency: ProficiencyLevel;
  note: string;
}

export interface AnalysisSnapshotDTO {
  id: string;
  resumeId: string;
  fileName: string;
  fileType: "PDF" | "DOC";
  targetRole: string;
  jobDescription: string;
  status: "Completed" | "Processing" | "Failed";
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

export const analysesApi = {
  listAnalyses() {
    return apiRequest<{
      analyses: AnalysisSnapshotDTO[];
      summary: DashboardSummaryDTO;
    }>("/analyses", { method: "GET" });
  },

  getAnalysis(id: string) {
    return apiRequest<{ analysis: AnalysisSnapshotDTO }>(`/analyses/${encodeURIComponent(id)}`, {
      method: "GET",
    });
  },

  createAnalysis(input: { resumeId: string; targetRole: string; jobDescription?: string }) {
    return apiRequest<{ analysis: AnalysisSnapshotDTO }>("/analyses", {
      method: "POST",
      body: JSON.stringify(input),
    });
  },

  deleteAnalysis(id: string) {
    return apiRequest<{ message: string }>(`/analyses/${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
  },
};

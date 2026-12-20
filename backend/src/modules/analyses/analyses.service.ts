import { analysisEvaluator } from "../../integrations/ai/analysisEvaluator.js";
import { AppError } from "../../shared/errors/AppError.js";
import { resumesRepository } from "../resumes/resumes.repository.js";
import { targetRolesService } from "../target-roles/targetRoles.service.js";
import { analysesRepository } from "./analyses.repository.js";
import type { AnalysisDocument } from "./analyses.model.js";
import type { AnalysisSnapshotDTO, DashboardSummaryDTO } from "./analyses.types.js";

function formatShortDate(date: Date): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

function toAnalysisDTO(doc: AnalysisDocument): AnalysisSnapshotDTO {
  return {
    id: doc._id.toString(),
    resumeId: doc.resumeId.toString(),
    fileName: doc.fileName,
    fileType: doc.fileType,
    targetRole: doc.targetRole,
    jobDescription: doc.jobDescription,
    status: doc.status,
    score: doc.score,
    summary: doc.summary,
    strengths: doc.strengths,
    improvements: doc.improvements,
    skills: doc.skills,
    created: formatShortDate(doc.createdAt),
    createdAt: doc.createdAt.toISOString(),
  };
}

export const analysesService = {
  async listAnalyses(userId: string): Promise<{
    analyses: AnalysisSnapshotDTO[];
    summary: DashboardSummaryDTO;
  }> {
    const docs = await analysesRepository.findByUserId(userId);
    const analyses = docs.map(toAnalysisDTO);

    const summary: DashboardSummaryDTO = {
      totalAnalyses: analyses.length,
      completedCount: analyses.filter((a) => a.status === "Completed").length,
      inProgressCount: analyses.filter((a) => a.status === "Processing").length,
      failedCount: analyses.filter((a) => a.status === "Failed").length,
    };

    return { analyses, summary };
  },

  async getAnalysisById(userId: string, analysisId: string): Promise<AnalysisSnapshotDTO> {
    const doc = await analysesRepository.findByIdForUser(analysisId, userId);
    if (!doc) {
      throw new AppError("Analysis not found.", 404);
    }
    return toAnalysisDTO(doc);
  },

  async createAnalysis(
    userId: string,
    input: {
      resumeId: string;
      targetRole: string;
      jobDescription: string;
    },
  ): Promise<AnalysisSnapshotDTO> {
    const resume = await resumesRepository.findByIdForUser(input.resumeId, userId);
    if (!resume) {
      throw new AppError("Resume not found.", 404);
    }

    const catalogRole = targetRolesService.findRoleByTitle(input.targetRole);
    const evaluation = await analysisEvaluator.evaluate({
      resumeText: resume.extractedText ?? "",
      fileName: resume.fileName,
      targetRole: input.targetRole,
      roleSkills: catalogRole?.skills ?? [],
      jobDescription: input.jobDescription,
    });

    const created = await analysesRepository.create({
      userId,
      resumeId: resume._id.toString(),
      fileName: resume.fileName,
      fileType: resume.fileType,
      targetRole: input.targetRole,
      jobDescription: input.jobDescription,
      status: "Completed",
      score: evaluation.score,
      summary: evaluation.summary,
      strengths: evaluation.strengths,
      improvements: evaluation.improvements,
      skills: evaluation.skills,
    });

    return toAnalysisDTO(created);
  },

  async deleteAnalysis(userId: string, analysisId: string): Promise<void> {
    const deleted = await analysesRepository.deleteByIdForUser(analysisId, userId);
    if (!deleted) {
      throw new AppError("Analysis not found.", 404);
    }
  },
};

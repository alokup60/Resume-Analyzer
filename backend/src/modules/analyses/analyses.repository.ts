import { AnalysisModel, type AnalysisDocument } from "./analyses.model.js";
import type { EvaluatedSkillItem } from "../../integrations/ai/analysisEvaluator.js";
import type { AnalysisStatus } from "./analyses.types.js";

export const analysesRepository = {
  findByUserId(userId: string): Promise<AnalysisDocument[]> {
    return AnalysisModel.find({ userId }).sort({ createdAt: -1 }).exec();
  },

  findByIdForUser(id: string, userId: string): Promise<AnalysisDocument | null> {
    return AnalysisModel.findOne({ _id: id, userId }).exec();
  },

  create(data: {
    userId: string;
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
  }): Promise<AnalysisDocument> {
    return AnalysisModel.create(data);
  },

  async deleteByIdForUser(id: string, userId: string): Promise<boolean> {
    const deleted = await AnalysisModel.findOneAndDelete({ _id: id, userId }).exec();
    return deleted !== null;
  },
};

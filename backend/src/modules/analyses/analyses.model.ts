import mongoose, { Schema, type Document, type Types } from "mongoose";
import type { EvaluatedSkillItem } from "../../integrations/ai/analysisEvaluator.js";
import type { AnalysisStatus } from "./analyses.types.js";

export interface AnalysisDocument extends Document {
  userId: Types.ObjectId;
  resumeId: Types.ObjectId;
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
  createdAt: Date;
  updatedAt: Date;
}

const evaluatedSkillSchema = new Schema<EvaluatedSkillItem>(
  {
    name: { type: String, required: true },
    category: {
      type: String,
      enum: ["Matched", "Partially Matched", "Missing Evidence", "Unclear Evidence"],
      required: true,
    },
    proficiency: {
      type: String,
      enum: ["Beginner", "Intermediate", "Advanced", "Insufficient Evidence"],
      required: true,
    },
    note: { type: String, required: true },
  },
  { _id: false },
);

const analysisSchema = new Schema<AnalysisDocument>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    resumeId: { type: Schema.Types.ObjectId, ref: "Resume", required: true },
    fileName: { type: String, required: true },
    fileType: { type: String, enum: ["PDF", "DOC"], required: true },
    targetRole: { type: String, required: true, trim: true },
    jobDescription: { type: String, default: "" },
    status: {
      type: String,
      enum: ["Completed", "Processing", "Failed"],
      default: "Completed",
    },
    score: { type: Number, default: null },
    summary: { type: String, required: true },
    strengths: { type: [String], default: [] },
    improvements: { type: [String], default: [] },
    skills: { type: [evaluatedSkillSchema], default: [] },
  },
  { timestamps: true },
);

export const AnalysisModel = mongoose.model<AnalysisDocument>("Analysis", analysisSchema);

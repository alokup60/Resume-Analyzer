import mongoose, { Schema, type Document, type Types } from "mongoose";
import type {
  ResumeExtensionLabel,
  ResumeFileType,
  ResumeProcessingStatus,
} from "./resumes.types.js";

export interface ResumeDocument extends Document {
  userId: Types.ObjectId;
  fileName: string;
  extensionLabel: ResumeExtensionLabel;
  fileType: ResumeFileType;
  sizeBytes: number;
  storageKey: string;
  extractedText: string;
  status: ResumeProcessingStatus;
  createdAt: Date;
  updatedAt: Date;
}

const resumeSchema = new Schema<ResumeDocument>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    fileName: { type: String, required: true, trim: true },
    extensionLabel: { type: String, enum: ["PDF", "DOC", "DOCX"], required: true },
    fileType: { type: String, enum: ["PDF", "DOC"], required: true },
    sizeBytes: { type: Number, required: true },
    storageKey: { type: String, required: true },
    extractedText: { type: String, default: "" },
    status: { type: String, enum: ["completed", "failed"], default: "completed" },
  },
  { timestamps: true },
);

export const ResumeModel = mongoose.model<ResumeDocument>("Resume", resumeSchema);

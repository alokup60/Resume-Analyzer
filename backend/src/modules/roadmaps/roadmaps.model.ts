import mongoose, { Schema, type Document, type Types } from "mongoose";
import type { RoadmapTopicItem } from "./roadmaps.types.js";

export interface RoadmapDocument extends Document {
  userId: Types.ObjectId;
  analysisId?: Types.ObjectId;
  targetRole: string;
  duration: string;
  weeklyPace: string;
  baselineTopics: RoadmapTopicItem[];
  topics: RoadmapTopicItem[];
  createdAt: Date;
  updatedAt: Date;
}

const roadmapResourceSchema = new Schema(
  {
    type: { type: String, enum: ["FREE", "PAID"], required: true },
    label: { type: String, required: true },
  },
  { _id: false },
);

const roadmapTopicSchema = new Schema<RoadmapTopicItem>(
  {
    id: { type: Number, required: true },
    title: { type: String, required: true },
    stage: { type: String, required: true },
    description: { type: String, required: true },
    status: {
      type: String,
      enum: ["NOT STARTED", "IN PROGRESS", "COMPLETED"],
      default: "NOT STARTED",
    },
    outcomes: { type: [String], default: [] },
    resources: { type: [roadmapResourceSchema], default: [] },
  },
  { _id: false },
);

const roadmapSchema = new Schema<RoadmapDocument>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    analysisId: { type: Schema.Types.ObjectId, ref: "Analysis" },
    targetRole: { type: String, required: true, trim: true },
    duration: { type: String, default: "8 weeks" },
    weeklyPace: { type: String, default: "5 hours / week" },
    baselineTopics: { type: [roadmapTopicSchema], default: [] },
    topics: { type: [roadmapTopicSchema], default: [] },
  },
  { timestamps: true },
);

export const RoadmapModel = mongoose.model<RoadmapDocument>("Roadmap", roadmapSchema);

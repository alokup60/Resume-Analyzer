import { z } from "zod";

export const updateRoadmapTopicSchema = z.object({
  status: z.enum(["NOT STARTED", "IN PROGRESS", "COMPLETED"]),
});

export const updateRoadmapSettingsSchema = z.object({
  duration: z.string().trim().min(1).max(60).optional(),
  weeklyPace: z.string().trim().min(1).max(60).optional(),
  resetToBaseline: z.boolean().optional(),
});

import { z } from "zod";

export const createAnalysisSchema = z.object({
  resumeId: z.string().trim().min(1, "Resume ID is required."),
  targetRole: z.string().trim().min(2, "Target role is required.").max(120),
  jobDescription: z.string().max(10_000).optional().default(""),
});

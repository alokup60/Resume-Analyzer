import { z } from "zod";

export const MAX_RESUME_SIZE_BYTES = 10 * 1024 * 1024;

export const createResumeSchema = z.object({
  fileName: z.string().trim().min(1, "File name is required.").max(255),
  sizeBytes: z
    .number()
    .int()
    .positive("Resume file cannot be empty.")
    .max(MAX_RESUME_SIZE_BYTES, "Resume file exceeds the 10 MB limit."),
  contentBase64: z.string().max(14_000_000).optional(),
  extractedText: z.string().max(100_000).optional(),
});

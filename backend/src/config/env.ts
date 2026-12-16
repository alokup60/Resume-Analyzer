import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),

  HOST: z.string().trim().min(1).default("127.0.0.1"),

  PORT: z.coerce.number().int().min(1).max(65535).default(5000),

  MONGODB_URI: z
    .string()
    .trim()
    .min(1, "MONGODB_URI is required")
    .refine(
      (value) => value.startsWith("mongodb://") || value.startsWith("mongodb+srv://"),
      "MONGODB_URI must be a valid MongoDB connection URI",
    ),

  JWT_SECRET: z.string().trim().min(16).default("dev-secret-change-in-production"),

  JWT_EXPIRES_IN: z.string().trim().default("7d"),

  GOOGLE_CLIENT_ID: z.string().trim().optional(),

  RESEND_API_KEY: z.string().trim().optional(),

  RESEND_FROM_EMAIL: z
    .string()
    .trim()
    .default("Resume Analyzer <onboarding@resend.dev>"),

  CLIENT_ORIGIN: z.string().trim().default("http://localhost:5173"),
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  console.error("Invalid environment configuration:");
  console.error(parsedEnv.error.issues);

  process.exit(1);
}

export const env = parsedEnv.data;

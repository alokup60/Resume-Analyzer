import "dotenv/config";
import { z } from "zod";

function emptyToUndefined(value: unknown): unknown {
  if (typeof value === "string" && value.trim() === "") {
    return undefined;
  }
  return value;
}

const optionalNonEmptyString = z.preprocess(emptyToUndefined, z.string().trim().min(1).optional());

const envSchema = z
  .object({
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

    JWT_ACCESS_SECRET: z.preprocess(emptyToUndefined, z.string().trim().min(16).optional()),

    JWT_REFRESH_SECRET: z.preprocess(emptyToUndefined, z.string().trim().min(16).optional()),

    JWT_SECRET: z.preprocess(emptyToUndefined, z.string().trim().min(16).optional()),

    JWT_EXPIRES_IN: z.string().trim().default("7d"),

    COOKIE_DOMAIN: optionalNonEmptyString,

    GOOGLE_CLIENT_ID: optionalNonEmptyString,

    RESEND_API_KEY: optionalNonEmptyString,

    RESEND_FROM_EMAIL: z.string().trim().default("Resume Analyzer <onboarding@resend.dev>"),

    CLIENT_ORIGIN: z.string().trim().default("http://localhost:5173"),

    AI_API_KEY: optionalNonEmptyString,

    AI_MODEL: z.preprocess(
      emptyToUndefined,
      z.string().trim().min(1).default("gemini-3.5-flash-lite"),
    ),

    STORAGE_PROVIDER: z.preprocess(emptyToUndefined, z.enum(["local", "r2"]).default("local")),

    STORAGE_BUCKET: optionalNonEmptyString,

    STORAGE_ENDPOINT: optionalNonEmptyString,

    AWS_REGION: z.preprocess(emptyToUndefined, z.string().trim().min(1).default("auto")),

    R2_ACCESS_KEY_ID: optionalNonEmptyString,

    R2_SECRET_ACCESS_KEY: optionalNonEmptyString,

    TURNSTILE_SECRET_KEY: optionalNonEmptyString,
  })
  .superRefine((data, ctx) => {
    const resolvedJwtSecret = data.JWT_ACCESS_SECRET ?? data.JWT_SECRET;
    if (data.NODE_ENV === "production" && !resolvedJwtSecret) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["JWT_ACCESS_SECRET"],
        message: "JWT_ACCESS_SECRET (or JWT_SECRET) is required in production.",
      });
    }

    if (data.STORAGE_PROVIDER === "r2" && !data.STORAGE_BUCKET) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["STORAGE_BUCKET"],
        message: "STORAGE_BUCKET is required when STORAGE_PROVIDER is set to r2.",
      });
    }

    if (data.STORAGE_PROVIDER === "r2" && !data.STORAGE_ENDPOINT) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["STORAGE_ENDPOINT"],
        message: "STORAGE_ENDPOINT is required when STORAGE_PROVIDER is set to r2.",
      });
    }
  })
  .transform((data) => ({
    ...data,
    JWT_SECRET: data.JWT_ACCESS_SECRET ?? data.JWT_SECRET ?? "dev-secret-change-in-production",
  }));

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  console.error("Invalid environment configuration:");
  console.error(parsedEnv.error.issues);

  process.exit(1);
}

export const env = parsedEnv.data;

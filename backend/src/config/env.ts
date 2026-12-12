import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
    NODE_ENV: z
        .enum(["development", "test", "production"])
        .default("development"),

    HOST: z.string().trim().min(1).default("127.0.0.1"),

    PORT: z.coerce.number().int().min(1).max(65535).default(5000),
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
    console.error("Invalid environment configuration:");
    console.error(parsedEnv.error.issues);

    process.exit(1);
}

export const env = parsedEnv.data;
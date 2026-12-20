import { afterEach, describe, expect, it, vi } from "vitest";
import request from "supertest";
import { DeleteObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { app } from "../src/app.js";
import { env } from "../src/config/env.js";
import { analysisEvaluator } from "../src/integrations/ai/analysisEvaluator.js";
import { storageAdapter } from "../src/integrations/storage/storageAdapter.js";
import { AppError } from "../src/shared/errors/AppError.js";

describe("Configured integrations (Gemini AI, AWS S3, and Cookie Domain)", () => {
  const originalAiKey = env.AI_API_KEY;
  const originalProvider = env.STORAGE_PROVIDER;
  const originalBucket = env.STORAGE_BUCKET;
  const originalCookieDomain = env.COOKIE_DOMAIN;

  afterEach(() => {
    env.AI_API_KEY = originalAiKey;
    env.STORAGE_PROVIDER = originalProvider;
    env.STORAGE_BUCKET = originalBucket;
    env.COOKIE_DOMAIN = originalCookieDomain;
    vi.restoreAllMocks();
  });

  it("uses Google Gemini when AI_API_KEY is configured and normalizes upstream errors", async () => {
    env.AI_API_KEY = "test-gemini-key";
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          candidates: [
            {
              content: {
                parts: [
                  {
                    text: JSON.stringify({
                      score: 84,
                      summary: "Estimated career alignment summary (not an ATS score).",
                      strengths: ["React hooks", "TypeScript"],
                      improvements: ["Add Playwright coverage details"],
                      skills: [
                        {
                          name: "React",
                          category: "Matched",
                          proficiency: "Advanced",
                          note: "Strong evidence in recent projects.",
                        },
                      ],
                    }),
                  },
                ],
              },
            },
          ],
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      ),
    );

    const output = await analysisEvaluator.evaluate({
      resumeText: "React TypeScript engineer with 3 years experience.",
      fileName: "resume.pdf",
      targetRole: "React Developer",
      roleSkills: [],
      jobDescription: "",
    });

    expect(fetchSpy).toHaveBeenCalledTimes(1);
    expect(output.score).toBe(84);
    expect(output.skills[0]?.category).toBe("Matched");

    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response("upstream error", { status: 500 }),
    );
    await expect(
      analysisEvaluator.evaluate({
        resumeText: "React developer",
        fileName: "resume.pdf",
        targetRole: "React Developer",
        roleSkills: [],
        jobDescription: "",
      }),
    ).rejects.toBeInstanceOf(AppError);
  });

  it("supports local fallback and AWS S3 PutObject/DeleteObject commands", async () => {
    env.STORAGE_PROVIDER = "local";
    const localResult = await storageAdapter.uploadResume({
      userId: "user-1",
      fileName: "cv.pdf",
      contentType: "application/pdf",
    });
    expect(localResult.provider).toBe("local");

    env.STORAGE_PROVIDER = "aws";
    env.STORAGE_BUCKET = "resume-analyzer-uploads";
    const sendSpy = vi.spyOn(S3Client.prototype, "send").mockResolvedValue({} as never);

    const s3Result = await storageAdapter.uploadResume({
      userId: "user-1",
      fileName: "cv.pdf",
      contentType: "application/pdf",
      contentBase64: Buffer.from("%PDF-1.7 sample").toString("base64"),
    });

    expect(s3Result.provider).toBe("s3");
    expect(sendSpy).toHaveBeenCalledWith(expect.any(PutObjectCommand));

    await storageAdapter.deleteResumeObject(s3Result.storageKey);
    expect(sendSpy).toHaveBeenCalledWith(expect.any(DeleteObjectCommand));
  });

  it("forwards COOKIE_DOMAIN cleanly on logout clearCookie when configured", async () => {
    env.COOKIE_DOMAIN = ".resumeanalyzer.dev";

    const res = await request(app).post("/api/v1/auth/logout").expect(200);
    const cookieHeader = res.headers["set-cookie"]?.[0] ?? "";
    expect(cookieHeader).toContain("Domain=.resumeanalyzer.dev");
  });
});

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import jwt from "jsonwebtoken";
import request from "supertest";
import { app } from "../src/app.js";
import { env } from "../src/config/env.js";
import { resumesRepository } from "../src/modules/resumes/resumes.repository.js";
import { analysesRepository } from "../src/modules/analyses/analyses.repository.js";
import type { ResumeDocument } from "../src/modules/resumes/resumes.model.js";
import type { AnalysisDocument } from "../src/modules/analyses/analyses.model.js";

function authCookieFor(userId: string): string {
  const token = jwt.sign({ sub: userId, email: `${userId}@example.com` }, env.JWT_SECRET, {
    expiresIn: "1h",
  });
  return `auth_token=${token}`;
}

describe("Resumes & Analyses API (/api/v1/resumes, /api/v1/analyses)", () => {
  const resumeStore = new Map<string, Record<string, unknown>>();
  const analysisStore = new Map<string, Record<string, unknown>>();
  const originalAiKey = env.AI_API_KEY;
  const originalStorageProvider = env.STORAGE_PROVIDER;
  let seq = 1;

  beforeEach(() => {
    env.AI_API_KEY = undefined;
    env.STORAGE_PROVIDER = "local";
    resumeStore.clear();
    analysisStore.clear();
    seq = 1;
    vi.restoreAllMocks();

    vi.spyOn(resumesRepository, "create").mockImplementation(async (data) => {
      const id = `res-${seq++}`;
      const doc = {
        _id: { toString: () => id },
        ...data,
        status: "completed",
        createdAt: new Date("2026-12-20T10:00:00Z"),
        updatedAt: new Date("2026-12-20T10:00:00Z"),
      };
      resumeStore.set(id, doc);
      return doc as unknown as ResumeDocument;
    });

    vi.spyOn(resumesRepository, "findByUserId").mockImplementation(async (userId) => {
      return [...resumeStore.values()]
        .filter((r) => r.userId === userId)
        .map((r) => r as unknown as ResumeDocument);
    });

    vi.spyOn(resumesRepository, "findByIdForUser").mockImplementation(async (id, userId) => {
      const doc = resumeStore.get(id);
      if (!doc || doc.userId !== userId) return null;
      return doc as unknown as ResumeDocument;
    });

    vi.spyOn(resumesRepository, "deleteByIdForUser").mockImplementation(async (id, userId) => {
      const doc = resumeStore.get(id);
      if (!doc || doc.userId !== userId) return null;
      resumeStore.delete(id);
      return doc as unknown as ResumeDocument;
    });

    vi.spyOn(analysesRepository, "create").mockImplementation(async (data) => {
      const id = `anl-${seq++}`;
      const doc = {
        _id: { toString: () => id },
        ...data,
        createdAt: new Date("2026-12-20T10:05:00Z"),
        updatedAt: new Date("2026-12-20T10:05:00Z"),
      };
      analysisStore.set(id, doc);
      return doc as unknown as AnalysisDocument;
    });

    vi.spyOn(analysesRepository, "findByUserId").mockImplementation(async (userId) => {
      return [...analysisStore.values()]
        .filter((a) => a.userId === userId)
        .map((a) => a as unknown as AnalysisDocument);
    });

    vi.spyOn(analysesRepository, "findByIdForUser").mockImplementation(async (id, userId) => {
      const doc = analysisStore.get(id);
      if (!doc || doc.userId !== userId) return null;
      return doc as unknown as AnalysisDocument;
    });

    vi.spyOn(analysesRepository, "deleteByIdForUser").mockImplementation(async (id, userId) => {
      const doc = analysisStore.get(id);
      if (!doc || doc.userId !== userId) return false;
      analysisStore.delete(id);
      return true;
    });
  });

  afterEach(() => {
    env.AI_API_KEY = originalAiKey;
    env.STORAGE_PROVIDER = originalStorageProvider;
  });

  it("rejects spoofed PDF magic bytes and validates real PDF creation + ownership listing", async () => {
    const aliceCookie = authCookieFor("user-alice");

    const spoofed = await request(app)
      .post("/api/v1/resumes")
      .set("Cookie", aliceCookie)
      .send({
        fileName: "spoofed.pdf",
        sizeBytes: 1200,
        contentBase64: Buffer.from("MZ-NOT-A-PDF").toString("base64"),
      })
      .expect(400);
    expect(spoofed.body.message).toMatch(/valid pdf header/i);

    const validPdf = await request(app)
      .post("/api/v1/resumes")
      .set("Cookie", aliceCookie)
      .send({
        fileName: "Alice_CV.pdf",
        sizeBytes: 2400,
        contentBase64: Buffer.from("%PDF-1.7 sample").toString("base64"),
        extractedText:
          "Senior developer with JavaScript ES6, React hooks, TypeScript, Tailwind CSS, Vitest Playwright testing, and ARIA accessibility experience.",
      })
      .expect(201);

    expect(validPdf.body.resume).toMatchObject({
      fileName: "Alice_CV.pdf",
      extensionLabel: "PDF",
      fileType: "PDF",
    });

    const listBob = await request(app)
      .get("/api/v1/resumes")
      .set("Cookie", authCookieFor("user-bob"))
      .expect(200);
    expect(listBob.body.resumes).toEqual([]);
  });

  it("enforces resume ownership, generates 4 approved skill buckets, and returns dashboard summary", async () => {
    const aliceCookie = authCookieFor("user-alice");
    const bobCookie = authCookieFor("user-bob");

    const createdResume = await request(app)
      .post("/api/v1/resumes")
      .set("Cookie", aliceCookie)
      .send({
        fileName: "Frontend_Resume.pdf",
        sizeBytes: 4096,
        extractedText:
          "Built accessible React and TypeScript web applications with JavaScript ES6, HTML, CSS, Vitest, Playwright, and WCAG ARIA testing.",
      })
      .expect(201);

    const resumeId = createdResume.body.resume.id as string;

    await request(app)
      .post("/api/v1/analyses")
      .set("Cookie", bobCookie)
      .send({ resumeId, targetRole: "Frontend Developer" })
      .expect(404);

    const analysisRes = await request(app)
      .post("/api/v1/analyses")
      .set("Cookie", aliceCookie)
      .send({ resumeId, targetRole: "Frontend Developer", jobDescription: "React TypeScript UI" })
      .expect(201);

    expect(analysisRes.body.analysis).toMatchObject({
      fileName: "Frontend_Resume.pdf",
      targetRole: "Frontend Developer",
      status: "Completed",
    });
    expect(analysisRes.body.analysis.score).toEqual(expect.any(Number));

    const categories = new Set(
      (analysisRes.body.analysis.skills as Array<{ category: string }>).map((s) => s.category),
    );
    for (const c of categories) {
      expect(["Matched", "Partially Matched", "Missing Evidence", "Unclear Evidence"]).toContain(c);
    }

    const listRes = await request(app)
      .get("/api/v1/analyses")
      .set("Cookie", aliceCookie)
      .expect(200);
    expect(listRes.body.summary).toEqual({
      totalAnalyses: 1,
      completedCount: 1,
      inProgressCount: 0,
      failedCount: 0,
    });

    const analysisId = analysisRes.body.analysis.id as string;
    await request(app)
      .delete(`/api/v1/analyses/${analysisId}`)
      .set("Cookie", aliceCookie)
      .expect(200);

    const afterDelete = await request(app)
      .get("/api/v1/analyses")
      .set("Cookie", aliceCookie)
      .expect(200);
    expect(afterDelete.body.analyses).toHaveLength(0);
  });
});

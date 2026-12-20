import { beforeEach, describe, expect, it, vi } from "vitest";
import jwt from "jsonwebtoken";
import request from "supertest";
import { app } from "../src/app.js";
import { env } from "../src/config/env.js";
import { roadmapsRepository } from "../src/modules/roadmaps/roadmaps.repository.js";
import type { RoadmapDocument } from "../src/modules/roadmaps/roadmaps.model.js";
import type { RoadmapTopicItem } from "../src/modules/roadmaps/roadmaps.types.js";

function authCookieFor(userId: string): string {
  const token = jwt.sign({ sub: userId, email: `${userId}@example.com` }, env.JWT_SECRET, {
    expiresIn: "1h",
  });
  return `auth_token=${token}`;
}

describe("Roadmaps API (/api/v1/roadmaps)", () => {
  let storedRoadmap: {
    _id: { toString(): string };
    userId: string;
    targetRole: string;
    duration: string;
    weeklyPace: string;
    baselineTopics: RoadmapTopicItem[];
    topics: RoadmapTopicItem[];
  } | null = null;

  beforeEach(() => {
    storedRoadmap = null;
    vi.restoreAllMocks();

    vi.spyOn(roadmapsRepository, "findLatestForUser").mockImplementation(async (userId) => {
      if (!storedRoadmap || storedRoadmap.userId !== userId) return null;
      return storedRoadmap as unknown as RoadmapDocument;
    });

    vi.spyOn(roadmapsRepository, "findByIdForUser").mockImplementation(async (id, userId) => {
      if (
        !storedRoadmap ||
        storedRoadmap._id.toString() !== id ||
        storedRoadmap.userId !== userId
      ) {
        return null;
      }
      return storedRoadmap as unknown as RoadmapDocument;
    });

    vi.spyOn(roadmapsRepository, "create").mockImplementation(async (data) => {
      storedRoadmap = {
        _id: { toString: () => "rm-1" },
        userId: data.userId,
        targetRole: data.targetRole,
        duration: data.duration,
        weeklyPace: data.weeklyPace,
        baselineTopics: data.baselineTopics,
        topics: data.topics,
      };
      return storedRoadmap as unknown as RoadmapDocument;
    });

    vi.spyOn(roadmapsRepository, "save").mockImplementation(async (doc) => doc);
  });

  it("initializes active roadmap, updates topic progress, enforces ownership, and resets to baseline", async () => {
    const aliceCookie = authCookieFor("user-alice");

    const activeRes = await request(app)
      .get("/api/v1/roadmaps/active")
      .set("Cookie", aliceCookie)
      .expect(200);

    expect(activeRes.body.roadmap).toMatchObject({
      id: "rm-1",
      targetRole: "React Developer",
      completedCount: 2,
      totalCount: 6,
      progressPercent: 33,
    });

    const updatedRes = await request(app)
      .patch("/api/v1/roadmaps/rm-1/topics/4")
      .set("Cookie", aliceCookie)
      .send({ status: "COMPLETED" })
      .expect(200);

    expect(updatedRes.body.roadmap.completedCount).toBe(3);
    expect(updatedRes.body.roadmap.progressPercent).toBe(50);

    await request(app)
      .patch("/api/v1/roadmaps/rm-1/topics/4")
      .set("Cookie", authCookieFor("user-bob"))
      .send({ status: "NOT STARTED" })
      .expect(404);

    const resetRes = await request(app)
      .patch("/api/v1/roadmaps/rm-1")
      .set("Cookie", aliceCookie)
      .send({ duration: "10 weeks", resetToBaseline: true })
      .expect(200);

    expect(resetRes.body.roadmap.duration).toBe("10 weeks");
    expect(resetRes.body.roadmap.completedCount).toBe(2);
    expect(resetRes.body.roadmap.progressPercent).toBe(33);
  });
});

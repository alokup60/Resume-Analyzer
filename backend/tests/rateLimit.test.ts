import express from "express";
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createRateLimiter } from "../src/middleware/rateLimit.js";

describe("createRateLimiter middleware", () => {
  it("allows requests within the limit and rejects excess requests with HTTP 429 and Retry-After", async () => {
    const app = express();
    app.post(
      "/test",
      createRateLimiter({
        windowMs: 60_000,
        maxRequests: 2,
        message: "Rate limit exceeded.",
      }),
      (_req, res) => {
        res.status(200).json({ ok: true });
      },
    );

    await request(app).post("/test").expect(200);
    await request(app).post("/test").expect(200);

    const blocked = await request(app).post("/test").expect(429);
    expect(blocked.body.message).toBe("Rate limit exceeded.");
    expect(blocked.headers["retry-after"]).toBeDefined();
  });
});

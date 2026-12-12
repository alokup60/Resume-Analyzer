import { describe, expect, it } from "vitest";
import request from "supertest";
import { app } from "../src/app.js";

describe("GET /api/v1/health", () => {
  it("should return HTTP 200 and API health information", async () => {
    const response = await request(app).get("/api/v1/health").expect(200);

    expect(response.body).toMatchObject({
      status: "ok",
      message: "Resume Analyzer API is running",
    });

    expect(response.body.timestamp).toBeDefined();
    expect(response.body.uptime).toEqual(expect.any(Number));
  });
});

describe("Unknown routes", () => {
  it("should return HTTP 404 for an unknown endpoint", async () => {
    const response = await request(app).get("/api/v1/unknown").expect(404);

    expect(response.body).toEqual({
      status: "error",
      message: "Route not found",
    });
  });
});

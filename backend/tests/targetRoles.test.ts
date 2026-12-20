import { describe, expect, it } from "vitest";
import jwt from "jsonwebtoken";
import request from "supertest";
import { app } from "../src/app.js";
import { env } from "../src/config/env.js";

function createTestAuthCookie(): string {
  const token = jwt.sign({ sub: "user-123", email: "dev@example.com" }, env.JWT_SECRET, {
    expiresIn: "1h",
  });
  return `auth_token=${token}`;
}

describe("Target Roles API (/api/v1/target-roles)", () => {
  it("rejects unauthenticated requests with 401 via requireAuth middleware", async () => {
    const res = await request(app).get("/api/v1/target-roles").expect(401);
    expect(res.body.message).toMatch(/not authenticated/i);
  });

  it("rejects invalid session cookies with 401", async () => {
    const res = await request(app)
      .get("/api/v1/target-roles")
      .set("Cookie", "auth_token=invalid.jwt.value")
      .expect(401);
    expect(res.body.message).toMatch(/invalid or expired/i);
  });

  it("returns the role catalog and supports query filtering for authenticated requests", async () => {
    const cookie = createTestAuthCookie();

    const allRes = await request(app).get("/api/v1/target-roles").set("Cookie", cookie).expect(200);
    expect(Array.isArray(allRes.body.roles)).toBe(true);
    expect(allRes.body.roles.length).toBeGreaterThanOrEqual(5);

    const filteredRes = await request(app)
      .get("/api/v1/target-roles?q=react")
      .set("Cookie", cookie)
      .expect(200);
    expect(filteredRes.body.roles).toEqual(
      expect.arrayContaining([expect.objectContaining({ title: "React Developer" })]),
    );
  });
});

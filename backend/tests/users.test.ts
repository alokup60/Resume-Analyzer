import argon2 from "argon2";
import jwt from "jsonwebtoken";
import request from "supertest";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { app } from "../src/app.js";
import { env } from "../src/config/env.js";
import { storageAdapter } from "../src/integrations/storage/storageAdapter.js";
import type { UserDocument } from "../src/modules/auth/auth.model.js";
import type { ResumeDocument } from "../src/modules/resumes/resumes.model.js";
import { usersRepository } from "../src/modules/users/users.repository.js";

function authCookieFor(userId: string): string {
  const token = jwt.sign({ sub: userId, email: `${userId}@example.com` }, env.JWT_SECRET, {
    expiresIn: "1h",
  });
  return `auth_token=${token}`;
}

describe("Users API (/api/v1/users)", () => {
  let mockUser: {
    _id: { toString(): string };
    name: string;
    email: string;
    passwordHash?: string;
    providers: ("email" | "google")[];
    createdAt: Date;
    save: () => Promise<UserDocument>;
  };

  beforeEach(async () => {
    vi.restoreAllMocks();
    const passwordHash = await argon2.hash("OldPassword123!", { type: argon2.argon2id });
    mockUser = {
      _id: { toString: () => "user-1" },
      name: "Alok Singh",
      email: "alok@example.com",
      passwordHash,
      providers: ["email"],
      createdAt: new Date("2026-12-01T00:00:00Z"),
      save: async () => mockUser as unknown as UserDocument,
    };

    vi.spyOn(usersRepository, "findById").mockImplementation(async (id) =>
      id === "user-1" ? (mockUser as unknown as UserDocument) : null,
    );
    vi.spyOn(usersRepository, "save").mockImplementation(async (user) => user);
    vi.spyOn(usersRepository, "findResumesByUserId").mockResolvedValue([
      { storageKey: "resumes/user-1/cv.pdf" } as unknown as ResumeDocument,
    ]);
    vi.spyOn(usersRepository, "deleteUserResources").mockResolvedValue(undefined);
    vi.spyOn(storageAdapter, "deleteResumeObject").mockResolvedValue(undefined);
  });

  it("rejects unauthenticated requests with 401", async () => {
    await request(app).get("/api/v1/users/me").expect(401);
  });

  it("returns profile and updates display name", async () => {
    const cookie = authCookieFor("user-1");

    const meRes = await request(app).get("/api/v1/users/me").set("Cookie", cookie).expect(200);
    expect(meRes.body.user).toMatchObject({
      id: "user-1",
      name: "Alok Singh",
      email: "alok@example.com",
      providers: ["email"],
    });

    const patchRes = await request(app)
      .patch("/api/v1/users/me")
      .set("Cookie", cookie)
      .send({ name: "Alok Raj Singh" })
      .expect(200);
    expect(patchRes.body.user.name).toBe("Alok Raj Singh");
  });

  it("validates current password and updates password hash", async () => {
    const cookie = authCookieFor("user-1");

    await request(app)
      .patch("/api/v1/users/me/password")
      .set("Cookie", cookie)
      .send({ currentPassword: "WrongPassword!", newPassword: "NewPassword123!" })
      .expect(401);

    await request(app)
      .patch("/api/v1/users/me/password")
      .set("Cookie", cookie)
      .send({ currentPassword: "OldPassword123!", newPassword: "NewPassword123!" })
      .expect(200);

    const verified = await argon2.verify(mockUser.passwordHash ?? "", "NewPassword123!");
    expect(verified).toBe(true);
  });

  it("deletes account, cleans up storage objects and DB resources, and clears cookie", async () => {
    const cookie = authCookieFor("user-1");
    const deleteStorageSpy = vi.spyOn(storageAdapter, "deleteResumeObject");
    const deleteDbSpy = vi.spyOn(usersRepository, "deleteUserResources");

    const res = await request(app).delete("/api/v1/users/me").set("Cookie", cookie).expect(200);
    expect(deleteStorageSpy).toHaveBeenCalledWith("resumes/user-1/cv.pdf");
    expect(deleteDbSpy).toHaveBeenCalledWith("user-1");
    expect(res.headers["set-cookie"]?.[0] ?? "").toContain("auth_token=");
  });
});

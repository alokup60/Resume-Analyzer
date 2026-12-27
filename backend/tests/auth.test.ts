import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import request from "supertest";
import { app } from "../src/app.js";
import { env } from "../src/config/env.js";
import { authRepository } from "../src/modules/auth/auth.repository.js";
import type { UserDocument } from "../src/modules/auth/auth.model.js";
import type { AuthProvider } from "../src/modules/auth/auth.types.js";

interface StoredUser {
  _id: { toString(): string };
  name: string;
  email: string;
  passwordHash?: string;
  googleId?: string;
  providers: AuthProvider[];
  failedLoginAttempts: number;
  lockUntil?: Date;
  resetPasswordTokenHash?: string;
  resetPasswordExpiresAt?: Date;
  save: () => Promise<UserDocument>;
}

describe("Auth API routes (/api/v1/auth)", () => {
  const users = new Map<string, StoredUser>();
  const originalTurnstileSecret = env.TURNSTILE_SECRET_KEY;
  let nextId = 1;

  function makeUserDoc(data: {
    name: string;
    email: string;
    passwordHash?: string;
    googleId?: string;
    providers: AuthProvider[];
  }): UserDocument {
    const id = `user-${nextId++}`;
    const doc: StoredUser = {
      _id: { toString: () => id },
      name: data.name,
      email: data.email.toLowerCase(),
      passwordHash: data.passwordHash,
      googleId: data.googleId,
      providers: [...data.providers],
      failedLoginAttempts: 0,
      save: async () => doc as unknown as UserDocument,
    };
    users.set(doc.email, doc);
    return doc as unknown as UserDocument;
  }

  beforeEach(() => {
    env.TURNSTILE_SECRET_KEY = undefined;
    users.clear();
    nextId = 1;
    vi.restoreAllMocks();

    vi.spyOn(authRepository, "findByEmail").mockImplementation(async (email) => {
      return (users.get(email.toLowerCase()) as unknown as UserDocument | undefined) ?? null;
    });
    vi.spyOn(authRepository, "findById").mockImplementation(async (id) => {
      for (const user of users.values()) {
        if (user._id.toString() === id) {
          return user as unknown as UserDocument;
        }
      }
      return null;
    });
    vi.spyOn(authRepository, "findByResetTokenHash").mockImplementation(async (hash) => {
      for (const user of users.values()) {
        if (
          user.resetPasswordTokenHash === hash &&
          user.resetPasswordExpiresAt &&
          user.resetPasswordExpiresAt.getTime() > Date.now()
        ) {
          return user as unknown as UserDocument;
        }
      }
      return null;
    });
    vi.spyOn(authRepository, "createUser").mockImplementation(async (data) => makeUserDoc(data));
    vi.spyOn(authRepository, "saveUser").mockImplementation(async (user) => user);
  });

  afterEach(() => {
    env.TURNSTILE_SECRET_KEY = originalTurnstileSecret;
  });

  it("registers a new user, sets an HttpOnly auth_token cookie, verifies /me, and logs out", async () => {
    const agent = request.agent(app);

    const registerRes = await agent
      .post("/api/v1/auth/register")
      .send({ name: "Alok Singh", email: "alok@example.com", password: "Password123!" })
      .expect(201);

    expect(registerRes.body.user).toMatchObject({
      name: "Alok Singh",
      email: "alok@example.com",
      providers: ["email"],
    });
    const setCookieHeader = registerRes.headers["set-cookie"]?.[0] ?? "";
    expect(setCookieHeader).toContain("auth_token=");
    expect(setCookieHeader).toContain("HttpOnly");

    const meRes = await agent.get("/api/v1/auth/me").expect(200);
    expect(meRes.body.user.email).toBe("alok@example.com");

    await agent.post("/api/v1/auth/logout").expect(200);
    await agent.get("/api/v1/auth/me").expect(401);
  });

  it("rejects duplicate email registration with 409 and invalid credentials with 401", async () => {
    await request(app)
      .post("/api/v1/auth/register")
      .send({ name: "Alok Singh", email: "dup@example.com", password: "Password123!" })
      .expect(201);

    const dupRes = await request(app)
      .post("/api/v1/auth/register")
      .send({ name: "Alok Two", email: "dup@example.com", password: "Password123!" })
      .expect(409);
    expect(dupRes.body.message).toMatch(/already exists/i);

    await request(app)
      .post("/api/v1/auth/login")
      .send({ email: "dup@example.com", password: "WrongPassword1!" })
      .expect(401);

    const validLogin = await request(app)
      .post("/api/v1/auth/login")
      .send({ email: "dup@example.com", password: "Password123!" })
      .expect(200);
    expect(validLogin.body.user.email).toBe("dup@example.com");
  });

  it("locks account after 5 consecutive failed logins with HTTP 423", async () => {
    await request(app)
      .post("/api/v1/auth/register")
      .send({ name: "Lock User", email: "lock@example.com", password: "Password123!" })
      .expect(201);

    for (let i = 0; i < 5; i++) {
      await request(app)
        .post("/api/v1/auth/login")
        .send({ email: "lock@example.com", password: "WrongPassword!" })
        .expect(401);
    }

    const lockedRes = await request(app)
      .post("/api/v1/auth/login")
      .send({ email: "lock@example.com", password: "Password123!" })
      .expect(423);
    expect(lockedRes.body.message).toMatch(/too many failed attempts/i);
  });

  it("returns 401 on /api/v1/auth/me when no cookie is present", async () => {
    const res = await request(app).get("/api/v1/auth/me").expect(401);
    expect(res.body.message).toMatch(/not authenticated/i);
  });
});

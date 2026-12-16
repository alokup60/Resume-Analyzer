import crypto from "node:crypto";
import argon2 from "argon2";
import { OAuth2Client } from "google-auth-library";
import jwt from "jsonwebtoken";
import { Resend } from "resend";
import { env } from "../../config/env.js";
import { authRepository } from "./auth.repository.js";
import type { UserDocument } from "./auth.model.js";
import type { AuthUserDTO, JwtPayload } from "./auth.types.js";

const MAX_FAILED_ATTEMPTS = 5;
const LOCK_DURATION_MS = 15 * 60 * 1000;
const RESET_TOKEN_TTL_MS = 60 * 60 * 1000;

const googleClient = new OAuth2Client(env.GOOGLE_CLIENT_ID);
const resendClient = env.RESEND_API_KEY ? new Resend(env.RESEND_API_KEY) : null;

export class AuthError extends Error {
  statusCode: number;

  constructor(message: string, statusCode = 400) {
    super(message);
    this.statusCode = statusCode;
  }
}

function toUserDTO(user: UserDocument): AuthUserDTO {
  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    providers: user.providers,
  };
}

export function signAuthToken(user: UserDocument): string {
  const payload: JwtPayload = {
    sub: user._id.toString(),
    email: user.email,
  };
  return jwt.sign(payload, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRES_IN as jwt.SignOptions["expiresIn"],
  });
}

export function verifyAuthToken(token: string): JwtPayload {
  return jwt.verify(token, env.JWT_SECRET) as JwtPayload;
}

export const authService = {
  async register(input: {
    name: string;
    email: string;
    password: string;
  }): Promise<{ user: AuthUserDTO; token: string }> {
    const existing = await authRepository.findByEmail(input.email);
    if (existing) {
      throw new AuthError("An account with this email already exists.", 409);
    }

    const passwordHash = await argon2.hash(input.password, {
      type: argon2.argon2id,
    });
    const user = await authRepository.createUser({
      name: input.name,
      email: input.email,
      passwordHash,
      providers: ["email"],
    });

    return { user: toUserDTO(user), token: signAuthToken(user) };
  },

  async login(input: {
    email: string;
    password: string;
  }): Promise<{ user: AuthUserDTO; token: string }> {
    const user = await authRepository.findByEmail(input.email);
    if (!user || !user.passwordHash) {
      throw new AuthError("Invalid email or password.", 401);
    }

    if (user.lockUntil && user.lockUntil.getTime() > Date.now()) {
      throw new AuthError(
        "Too many failed attempts. Please try again in 15 minutes.",
        423,
      );
    }

    const isMatch = await argon2.verify(user.passwordHash, input.password);
    if (!isMatch) {
      user.failedLoginAttempts += 1;
      if (user.failedLoginAttempts >= MAX_FAILED_ATTEMPTS) {
        user.lockUntil = new Date(Date.now() + LOCK_DURATION_MS);
        user.failedLoginAttempts = 0;
      }
      await authRepository.saveUser(user);
      throw new AuthError("Invalid email or password.", 401);
    }

    if (user.failedLoginAttempts > 0 || user.lockUntil) {
      user.failedLoginAttempts = 0;
      user.lockUntil = undefined;
      await authRepository.saveUser(user);
    }

    return { user: toUserDTO(user), token: signAuthToken(user) };
  },

  async googleLogin(
    idToken: string,
  ): Promise<{ user: AuthUserDTO; token: string }> {
    if (!env.GOOGLE_CLIENT_ID) {
      throw new AuthError("Google authentication is not configured.", 500);
    }

    const ticket = await googleClient.verifyIdToken({
      idToken,
      audience: env.GOOGLE_CLIENT_ID,
    });
    const payload = ticket.getPayload();

    if (!payload || !payload.email) {
      throw new AuthError("Invalid Google token.", 401);
    }

    let user = await authRepository.findByEmail(payload.email);

    if (!user) {
      user = await authRepository.createUser({
        name: payload.name ?? payload.email.split("@")[0] ?? "User",
        email: payload.email,
        googleId: payload.sub,
        providers: ["google"],
      });
    } else if (!user.googleId) {
      user.googleId = payload.sub;
      if (!user.providers.includes("google")) {
        user.providers.push("google");
      }
      await authRepository.saveUser(user);
    }

    return { user: toUserDTO(user), token: signAuthToken(user) };
  },

  async getCurrentUser(userId: string): Promise<AuthUserDTO> {
    const user = await authRepository.findById(userId);
    if (!user) {
      throw new AuthError("User not found.", 404);
    }
    return toUserDTO(user);
  },

  async forgotPassword(email: string): Promise<void> {
    const user = await authRepository.findByEmail(email);
    if (!user) {
      return;
    }

    if (!resendClient) {
      throw new AuthError("Email service is not configured.", 500);
    }

    const rawToken = crypto.randomBytes(32).toString("hex");
    const tokenHash = crypto
      .createHash("sha256")
      .update(rawToken)
      .digest("hex");

    user.resetPasswordTokenHash = tokenHash;
    user.resetPasswordExpiresAt = new Date(Date.now() + RESET_TOKEN_TTL_MS);
    await authRepository.saveUser(user);

    const resetUrl = `${env.CLIENT_ORIGIN}/reset-password?token=${rawToken}`;

    if (env.NODE_ENV === "development") {
      console.info(`[DEV] Password reset link for ${user.email}: ${resetUrl}`);
    }

    const { error } = await resendClient.emails.send({
      from: env.RESEND_FROM_EMAIL,
      to: user.email,
      subject: "Reset your Resume Analyzer password",
      html: `
        <p>Hi ${user.name},</p>
        <p>Click the link below to reset your password. This link expires in 1 hour.</p>
        <p><a href="${resetUrl}">Reset Password</a></p>
        <p>If you didn't request this, you can safely ignore this email.</p>
      `,
    });

    if (error && env.NODE_ENV !== "development") {
      throw new AuthError("Failed to send reset email.", 500);
    }
  },

  async resetPassword(token: string, newPassword: string): Promise<void> {
    const tokenHash = crypto.createHash("sha256").update(token).digest("hex");
    const user = await authRepository.findByResetTokenHash(tokenHash);
    if (!user) {
      throw new AuthError("Reset link is invalid or has expired.", 400);
    }

    user.passwordHash = await argon2.hash(newPassword, {
      type: argon2.argon2id,
    });
    if (!user.providers.includes("email")) {
      user.providers.push("email");
    }
    user.resetPasswordTokenHash = undefined;
    user.resetPasswordExpiresAt = undefined;
    user.failedLoginAttempts = 0;
    user.lockUntil = undefined;
    await authRepository.saveUser(user);
  },
};

import crypto from "node:crypto";
import { RefreshSessionModel } from "./refreshSession.model.js";
import { authRepository } from "./auth.repository.js";
import { AuthError, signAuthToken } from "./auth.service.js";
import type { AuthUserDTO } from "./auth.types.js";

const REFRESH_TTL_MS = 7 * 24 * 60 * 60 * 1000;

function hashToken(rawToken: string): string {
  return crypto.createHash("sha256").update(rawToken).digest("hex");
}

/**
 * Manages revocable, single-use refresh sessions stored as SHA-256 hashes in MongoDB.
 */
export const refreshSessionService = {
  async issue(userId: string): Promise<string> {
    const rawToken = crypto.randomBytes(32).toString("hex");
    await RefreshSessionModel.create({
      userId,
      tokenHash: hashToken(rawToken),
      expiresAt: new Date(Date.now() + REFRESH_TTL_MS),
    });
    return rawToken;
  },

  async rotate(rawToken: string): Promise<{
    user: AuthUserDTO;
    accessToken: string;
    refreshToken: string;
  }> {
    const tokenHash = hashToken(rawToken);
    const session = await RefreshSessionModel.findOne({
      tokenHash,
      revokedAt: { $exists: false },
      expiresAt: { $gt: new Date() },
    }).exec();

    if (!session) {
      throw new AuthError("Invalid or expired refresh session.", 401);
    }

    const user = await authRepository.findById(session.userId.toString());
    if (!user) {
      session.revokedAt = new Date();
      await session.save();
      throw new AuthError("User not found.", 401);
    }

    // Revoke old session before issuing a fresh pair (rotation).
    session.revokedAt = new Date();
    await session.save();

    const accessToken = signAuthToken(user);
    const refreshToken = await this.issue(user._id.toString());

    return {
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        providers: user.providers,
      },
      accessToken,
      refreshToken,
    };
  },

  async revoke(rawToken: string): Promise<void> {
    await RefreshSessionModel.updateOne(
      { tokenHash: hashToken(rawToken), revokedAt: { $exists: false } },
      { $set: { revokedAt: new Date() } },
    ).exec();
  },
};

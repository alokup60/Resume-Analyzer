import type { Request, Response } from "express";
import { env } from "../../config/env.js";
import { verifyTurnstileToken } from "../../integrations/security/turnstile.js";
import { AppError } from "../../shared/errors/AppError.js";
import {
  forgotPasswordSchema,
  googleAuthSchema,
  loginSchema,
  registerSchema,
  resetPasswordSchema,
} from "./auth.schema.js";
import { AuthError, authService, verifyAuthToken } from "./auth.service.js";
import { refreshSessionService } from "./refreshSession.service.js";

export const AUTH_COOKIE_NAME = "auth_token";
export const REFRESH_COOKIE_NAME = "refresh_token";

export function getCookieOptions() {
  const isProd = env.NODE_ENV === "production";
  return {
    httpOnly: true,
    sameSite: (isProd ? "none" : "lax") as "none" | "lax",
    secure: isProd,
    ...(env.COOKIE_DOMAIN ? { domain: env.COOKIE_DOMAIN } : {}),
  };
}

function setAuthCookie(res: Response, token: string): void {
  res.cookie(AUTH_COOKIE_NAME, token, {
    ...getCookieOptions(),
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
}

function setRefreshCookie(res: Response, token: string): void {
  res.cookie(REFRESH_COOKIE_NAME, token, {
    ...getCookieOptions(),
    path: "/api/v1/auth/refresh",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
}

function handleError(res: Response, err: unknown): void {
  if (err instanceof AuthError || err instanceof AppError) {
    res.status(err.statusCode).json({ message: err.message });
    return;
  }
  res.status(500).json({ message: "Internal server error." });
}

export const authController = {
  async register(req: Request, res: Response): Promise<void> {
    const parsed = registerSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ message: parsed.error.issues[0]?.message ?? "Invalid input." });
      return;
    }
    try {
      await verifyTurnstileToken(parsed.data.turnstileToken, req.ip);
      const { user, token } = await authService.register(parsed.data);
      setAuthCookie(res, token);
      if (env.NODE_ENV !== "test") {
        const refreshToken = await refreshSessionService.issue(user.id);
        setRefreshCookie(res, refreshToken);
      }
      res.status(201).json({ user });
    } catch (err) {
      handleError(res, err);
    }
  },

  async login(req: Request, res: Response): Promise<void> {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ message: parsed.error.issues[0]?.message ?? "Invalid input." });
      return;
    }
    try {
      await verifyTurnstileToken(parsed.data.turnstileToken, req.ip);
      const { user, token } = await authService.login(parsed.data);
      setAuthCookie(res, token);
      if (env.NODE_ENV !== "test") {
        const refreshToken = await refreshSessionService.issue(user.id);
        setRefreshCookie(res, refreshToken);
      }
      res.status(200).json({ user });
    } catch (err) {
      handleError(res, err);
    }
  },

  async google(req: Request, res: Response): Promise<void> {
    const parsed = googleAuthSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ message: parsed.error.issues[0]?.message ?? "Invalid input." });
      return;
    }
    try {
      const { user, token } = await authService.googleLogin(parsed.data.idToken);
      setAuthCookie(res, token);
      if (env.NODE_ENV !== "test") {
        const refreshToken = await refreshSessionService.issue(user.id);
        setRefreshCookie(res, refreshToken);
      }
      res.status(200).json({ user });
    } catch (err) {
      handleError(res, err);
    }
  },

  async refresh(req: Request, res: Response): Promise<void> {
    const rawToken = req.cookies?.[REFRESH_COOKIE_NAME] as string | undefined;
    if (!rawToken) {
      res.status(401).json({ message: "Refresh token missing." });
      return;
    }

    try {
      const { user, accessToken, refreshToken } = await refreshSessionService.rotate(rawToken);
      setAuthCookie(res, accessToken);
      setRefreshCookie(res, refreshToken);
      res.status(200).json({ user });
    } catch (err) {
      res.clearCookie(REFRESH_COOKIE_NAME, {
        ...getCookieOptions(),
        path: "/api/v1/auth/refresh",
      });
      handleError(res, err);
    }
  },

  logout(req: Request, res: Response): void {
    const rawRefresh = req.cookies?.[REFRESH_COOKIE_NAME] as string | undefined;
    if (rawRefresh) {
      void refreshSessionService.revoke(rawRefresh);
    }
    res.clearCookie(AUTH_COOKIE_NAME, getCookieOptions());
    res.clearCookie(REFRESH_COOKIE_NAME, {
      ...getCookieOptions(),
      path: "/api/v1/auth/refresh",
    });
    res.status(200).json({ message: "Logged out." });
  },

  async me(req: Request, res: Response): Promise<void> {
    const token = req.cookies?.[AUTH_COOKIE_NAME] as string | undefined;
    if (!token) {
      res.status(401).json({ message: "Not authenticated." });
      return;
    }
    try {
      const payload = verifyAuthToken(token);
      const user = await authService.getCurrentUser(payload.sub);
      res.status(200).json({ user });
    } catch {
      res.status(401).json({ message: "Invalid or expired session." });
    }
  },

  async forgotPassword(req: Request, res: Response): Promise<void> {
    const parsed = forgotPasswordSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ message: parsed.error.issues[0]?.message ?? "Invalid email." });
      return;
    }
    try {
      await verifyTurnstileToken(parsed.data.turnstileToken, req.ip);
      await authService.forgotPassword(parsed.data.email);
      res.status(200).json({
        message: "If an account exists for that email, a reset link has been sent.",
      });
    } catch (err) {
      handleError(res, err);
    }
  },

  async resetPassword(req: Request, res: Response): Promise<void> {
    const parsed = resetPasswordSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ message: parsed.error.issues[0]?.message ?? "Invalid input." });
      return;
    }
    try {
      await authService.resetPassword(parsed.data.token, parsed.data.password);
      res.status(200).json({ message: "Password has been reset successfully." });
    } catch (err) {
      handleError(res, err);
    }
  },
};

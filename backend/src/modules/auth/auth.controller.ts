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

export const AUTH_COOKIE_NAME = "auth_token";

export function getCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: env.NODE_ENV === "production",
    ...(env.COOKIE_DOMAIN ? { domain: env.COOKIE_DOMAIN } : {}),
  };
}

function setAuthCookie(res: Response, token: string): void {
  res.cookie(AUTH_COOKIE_NAME, token, {
    ...getCookieOptions(),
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
      res.status(200).json({ user });
    } catch (err) {
      handleError(res, err);
    }
  },

  logout(_req: Request, res: Response): void {
    res.clearCookie(AUTH_COOKIE_NAME, getCookieOptions());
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

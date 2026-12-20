import type { NextFunction, Request, Response } from "express";
import { verifyAuthToken } from "../modules/auth/auth.service.js";

export interface AuthContext {
  userId: string;
  email: string;
}

const COOKIE_NAME = "auth_token";

/**
 * Verifies the HttpOnly auth_token JWT cookie and attaches user context to res.locals.auth.
 */
export function requireAuth(req: Request, res: Response, next: NextFunction): void {
  const token = req.cookies?.[COOKIE_NAME] as string | undefined;
  if (!token) {
    res.status(401).json({ message: "Not authenticated." });
    return;
  }

  try {
    const payload = verifyAuthToken(token);
    res.locals.auth = {
      userId: payload.sub,
      email: payload.email,
    } satisfies AuthContext;
    next();
  } catch {
    res.status(401).json({ message: "Invalid or expired session." });
  }
}

export function getAuthContext(res: Response): AuthContext {
  const auth = res.locals.auth as AuthContext | undefined;
  if (!auth) {
    throw new Error("Missing auth context on protected route.");
  }
  return auth;
}

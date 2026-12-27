import type { NextFunction, Request, Response } from "express";

export interface RateLimitOptions {
  windowMs: number;
  maxRequests: number;
  message?: string;
}

interface BucketEntry {
  count: number;
  resetAt: number;
}

/**
 * Lightweight in-memory sliding-window IP rate limiter.
 * For multi-instance production deployments, swap the backing Map for Redis.
 */
export function createRateLimiter(options: RateLimitOptions) {
  const buckets = new Map<string, BucketEntry>();
  const errorMessage =
    options.message ?? "Too many requests. Please wait a few minutes and try again.";

  return (req: Request, res: Response, next: NextFunction): void => {
    const key = req.ip || req.socket.remoteAddress || "unknown";
    const now = Date.now();
    const existing = buckets.get(key);

    if (!existing || existing.resetAt <= now) {
      buckets.set(key, { count: 1, resetAt: now + options.windowMs });
      next();
      return;
    }

    if (existing.count >= options.maxRequests) {
      const retryAfterSeconds = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
      res.setHeader("Retry-After", String(retryAfterSeconds));
      res.status(429).json({ message: errorMessage });
      return;
    }

    existing.count += 1;
    next();
  };
}

/** Protects login, registration, and password reset from brute-force and bot floods. */
export const authRateLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  maxRequests: 15,
  message: "Too many authentication attempts. Please try again in 15 minutes.",
});

/** Protects Gemini AI quota from abusive or scripted analysis bursts. */
export const analysisRateLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  maxRequests: 20,
  message: "Too many analysis requests. Please wait a few minutes before trying again.",
});

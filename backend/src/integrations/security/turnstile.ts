import { env } from "../../config/env.js";
import { AppError } from "../../shared/errors/AppError.js";

/**
 * Verifies a Cloudflare Turnstile token server-side against Cloudflare's siteverify API.
 * Skips verification when TURNSTILE_SECRET_KEY is unset (offline dev/automated tests).
 */
export async function verifyTurnstileToken(
  token: string | undefined,
  remoteIp?: string,
): Promise<void> {
  if (!env.TURNSTILE_SECRET_KEY) {
    return;
  }

  if (!token || !token.trim()) {
    throw new AppError("Please complete the human verification check.", 400);
  }

  const formData = new URLSearchParams({
    secret: env.TURNSTILE_SECRET_KEY,
    response: token.trim(),
  });
  if (remoteIp) {
    formData.set("remoteip", remoteIp);
  }

  let response: Response;
  try {
    response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: formData,
      signal: AbortSignal.timeout(10_000),
    });
  } catch {
    throw new AppError("Verification service timed out. Please try again.", 502);
  }

  const data = (await response.json().catch(() => ({}))) as { success?: boolean };
  if (!response.ok || !data.success) {
    throw new AppError("Human verification failed. Please retry the check.", 403);
  }
}

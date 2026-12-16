import { useState, type FormEvent } from "react";
import { ArrowRight, Eye, EyeOff, Lock, Sparkles } from "lucide-react";
import { authApi } from "./authApi.ts";

interface ResetPasswordPageProps {
  onBackToLogin: () => void;
}

export function ResetPasswordPage({ onBackToLogin }: ResetPasswordPageProps) {
  const token =
    new URLSearchParams(window.location.search).get("token") ?? "";
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!token) {
      setError("Reset token is missing from the URL.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    setError(null);
    setIsSubmitting(true);
    try {
      const { message } = await authApi.resetPassword(token, password);
      setSuccess(`${message} Redirecting to Log in...`);
      setTimeout(() => {
        onBackToLogin();
      }, 1200);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to reset password.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-canvas px-5 py-10 text-primary">
      <div className="w-full max-w-md rounded-2xl border border-border-subtle bg-surface p-8 shadow-sm">
        <div className="mb-6 flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-primary text-white">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
          </div>
          <span className="font-display text-lg font-bold tracking-tight text-primary">
            Resume Analyzer
          </span>
        </div>

        <h1 className="font-display text-2xl font-bold text-primary">
          Set a new password
        </h1>
        <p className="mt-1.5 text-sm text-secondary">
          Choose a strong password of at least 8 characters.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          {error && (
            <div
              role="alert"
              className="rounded-xl border border-(--status-error-border) bg-(--status-error-bg) px-4 py-2.5 text-sm text-(--status-error-text)"
            >
              {error}
            </div>
          )}
          {success && (
            <div
              role="status"
              className="rounded-xl border border-(--status-success-border) bg-(--status-success-bg) px-4 py-2.5 text-sm text-(--status-success-text)"
            >
              {success}
            </div>
          )}

          <div className="relative flex items-center">
            <Lock
              className="pointer-events-none absolute left-4 h-4 w-4 text-muted"
              aria-hidden="true"
            />
            <input
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="New password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-(--border-subtle) bg-surface py-3 pr-11 pl-11 text-sm text-primary placeholder:text-muted focus:border-(--focus-indicator) focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3.5 rounded-full p-1 text-muted transition-colors hover:text-primary"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Eye className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>

          <button
            type="submit"
            disabled={isSubmitting || Boolean(success)}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-primary px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-deep disabled:opacity-60"
          >
            <span>{isSubmitting ? "Resetting..." : "Reset password"}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <p className="pt-2 text-center text-xs text-secondary">
            <button
              type="button"
              onClick={onBackToLogin}
              className="font-semibold text-(--text-link) underline-offset-2 hover:underline"
            >
              Back to Log in
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}

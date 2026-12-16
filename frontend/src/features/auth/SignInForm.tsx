import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Eye, EyeOff, Lock, Mail } from "lucide-react";
import { authApi, type AuthUser } from "./authApi.ts";
import { GoogleAuthButton } from "./GoogleAuthButton.tsx";

interface SignInFormProps {
  onSwitchToSignUp: () => void;
  onSuccess?: (user: AuthUser) => void;
}

export function SignInForm({ onSwitchToSignUp, onSuccess }: SignInFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isForgotMode, setIsForgotMode] = useState(false);
  const [forgotSent, setForgotSent] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!isEmailValid) {
      setError("Please enter a valid email address.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    setError(null);
    setIsSubmitting(true);
    try {
      const { user } = await authApi.login({ email, password });
      onSuccess?.(user);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to log in.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleForgotSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!isEmailValid) {
      setError("Please enter a valid email address.");
      return;
    }
    setError(null);
    setIsSubmitting(true);
    try {
      const { message } = await authApi.forgotPassword(email);
      setForgotSent(message);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to send reset link.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isForgotMode) {
    return (
      <form
        onSubmit={handleForgotSubmit}
        className="w-full space-y-4"
        noValidate
      >
        {error && (
          <div
            role="alert"
            className="rounded-xl border border-(--status-error-border) bg-(--status-error-bg) px-4 py-2.5 text-sm text-(--status-error-text)"
          >
            {error}
          </div>
        )}
        {forgotSent && (
          <div
            role="status"
            className="rounded-xl border border-(--status-success-border) bg-(--status-success-bg) px-4 py-2.5 text-sm text-(--status-success-text)"
          >
            {forgotSent}
          </div>
        )}

        <div className="space-y-1.5">
          <label
            htmlFor="forgot-email"
            className="hidden text-sm font-medium text-primary lg:block"
          >
            Email
          </label>
          <div className="relative flex items-center">
            <Mail
              className="pointer-events-none absolute left-4 h-4 w-4 text-muted"
              aria-hidden="true"
            />
            <input
              id="forgot-email"
              type="email"
              autoComplete="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-full border border-(--border-subtle) bg-surface py-3 pr-4 pl-11 text-sm text-primary placeholder:text-muted focus:border-(--focus-indicator) focus:outline-none focus:ring-2 focus:ring-brand-primary/20 lg:rounded-xl"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-primary px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-deep focus:outline-none focus:ring-2 focus:ring-brand-primary/40 disabled:opacity-60 lg:rounded-xl"
        >
          <span>{isSubmitting ? "Sending..." : "Send reset link"}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>

        <p className="pt-2 text-center text-xs text-secondary">
          <button
            type="button"
            onClick={() => {
              setIsForgotMode(false);
              setError(null);
              setForgotSent(null);
            }}
            className="font-semibold text-(--text-link) underline-offset-2 hover:underline"
          >
            Back to Log in
          </button>
        </p>
      </form>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-4" noValidate>
      {error && (
        <div
          role="alert"
          className="rounded-xl border border-(--status-error-border) bg-(--status-error-bg) px-4 py-2.5 text-sm text-(--status-error-text)"
        >
          {error}
        </div>
      )}

      {/* Email */}
      <div className="space-y-1.5">
        <label
          htmlFor="signin-email"
          className="hidden text-sm font-medium text-primary lg:block"
        >
          Email
        </label>
        <div className="relative flex items-center">
          <Mail
            className="pointer-events-none absolute left-4 h-4 w-4 text-muted"
            aria-hidden="true"
          />
          <input
            id="signin-email"
            type="email"
            autoComplete="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-full border border-(--border-subtle) bg-surface py-3 pr-11 pl-11 text-sm text-primary placeholder:text-muted focus:border-(--focus-indicator) focus:outline-none focus:ring-2 focus:ring-brand-primary/20 lg:rounded-xl"
          />
          {isEmailValid && (
            <CheckCircle2
              className="pointer-events-none absolute right-4 h-4 w-4 text-brand-primary"
              aria-hidden="true"
            />
          )}
        </div>
      </div>

      {/* Password */}
      <div className="space-y-1.5">
        <label
          htmlFor="signin-password"
          className="hidden text-sm font-medium text-primary lg:block"
        >
          Password
        </label>
        <div className="relative flex items-center">
          <Lock
            className="pointer-events-none absolute left-4 h-4 w-4 text-muted"
            aria-hidden="true"
          />
          <input
            id="signin-password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-full border border-(--border-subtle) bg-surface py-3 pr-11 pl-11 text-sm text-primary placeholder:text-muted focus:border-(--focus-indicator) focus:outline-none focus:ring-2 focus:ring-brand-primary/20 lg:rounded-xl"
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-3.5 rounded-full p-1 text-muted transition-colors hover:text-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/30"
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Eye className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => {
            setIsForgotMode(true);
            setError(null);
          }}
          className="text-xs font-medium text-(--text-link) hover:underline"
        >
          Forgot password?
        </button>
      </div>

      {/* Primary CTA */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-primary px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-deep focus:outline-none focus:ring-2 focus:ring-brand-primary/40 disabled:opacity-60 lg:rounded-xl"
      >
        <span>{isSubmitting ? "Logging in..." : "Log in"}</span>
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>

      {/* Divider */}
      <div className="relative flex items-center py-1">
        <div className="grow border-t border-(--border-subtle)" />
        <span className="mx-3 shrink text-xs text-muted">or continue with</span>
        <div className="grow border-t border-(--border-subtle)" />
      </div>

      {/* Social OAuth */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
        <GoogleAuthButton onSuccess={onSuccess} onError={setError} />

        <button
          type="button"
          className="flex items-center justify-center gap-2.5 rounded-full border border-(--border-subtle) bg-surface px-4 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-surface-raised focus:outline-none focus:ring-2 focus:ring-brand-primary/20 lg:rounded-xl"
        >
          <svg
            className="h-4 w-4 fill-current"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
          </svg>
          <span>GitHub</span>
        </button>
      </div>

      {/* Switch to Sign Up */}
      <p className="pt-2 text-center text-xs text-secondary">
        Don&apos;t have an account?{" "}
        <button
          type="button"
          onClick={onSwitchToSignUp}
          className="font-semibold text-(--text-link) underline-offset-2 hover:underline"
        >
          Sign up
        </button>
      </p>
    </form>
  );
}

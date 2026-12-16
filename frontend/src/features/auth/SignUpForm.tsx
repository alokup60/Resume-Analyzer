import { useState, type FormEvent } from "react";
import { ArrowRight, Eye, EyeOff, Lock, Mail, User } from "lucide-react";
import { authApi, type AuthUser } from "./authApi.ts";
import { GoogleAuthButton } from "./GoogleAuthButton.tsx";

interface SignUpFormProps {
  onSwitchToSignIn: () => void;
  onSuccess?: (user: AuthUser) => void;
}

function getPasswordStrength(password: string): {
  score: number;
  label: string;
} {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++;
  if (/\d/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  const labels = ["Weak", "Fair", "Good", "Strong"];
  return {
    score,
    label: score === 0 ? "" : labels[score - 1],
  };
}

export function SignUpForm({ onSwitchToSignIn, onSuccess }: SignUpFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const strength = getPasswordStrength(password);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please enter your full name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    if (!agreed) {
      setError("Please agree to the Terms & Privacy Policy.");
      return;
    }
    setError(null);
    setIsSubmitting(true);
    try {
      const { user } = await authApi.register({
        name: name.trim(),
        email,
        password,
      });
      onSuccess?.(user);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to create account.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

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

      {/* Name */}
      <div className="space-y-1.5">
        <label
          htmlFor="signup-name"
          className="hidden text-sm font-medium text-primary lg:block"
        >
          Name
        </label>
        <div className="relative flex items-center">
          <User
            className="pointer-events-none absolute left-4 h-4 w-4 text-muted"
            aria-hidden="true"
          />
          <input
            id="signup-name"
            type="text"
            autoComplete="name"
            placeholder="Full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-full border border-(--border-subtle) bg-surface py-3 pr-4 pl-11 text-sm text-primary placeholder:text-muted focus:border-(--focus-indicator) focus:outline-none focus:ring-2 focus:ring-brand-primary/20 lg:rounded-xl"
          />
        </div>
      </div>

      {/* Email */}
      <div className="space-y-1.5">
        <label
          htmlFor="signup-email"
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
            id="signup-email"
            type="email"
            autoComplete="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-full border border-(--border-subtle) bg-surface py-3 pr-4 pl-11 text-sm text-primary placeholder:text-muted focus:border-(--focus-indicator) focus:outline-none focus:ring-2 focus:ring-brand-primary/20 lg:rounded-xl"
          />
        </div>
      </div>

      {/* Password + Strength */}
      <div className="space-y-1.5">
        <label
          htmlFor="signup-password"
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
            id="signup-password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder="Create a password"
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

        {/* Password strength bars (mobile & desktop) */}
        {password.length > 0 ? (
          <div className="flex items-center gap-2 pt-1">
            <div className="grid flex-1 grid-cols-4 gap-1.5">
              {[1, 2, 3, 4].map((level) => (
                <div
                  key={level}
                  className={`h-1 rounded-full transition-colors ${
                    level <= strength.score
                      ? strength.score >= 3
                        ? "bg-brand-primary"
                        : "bg-(--status-warning)"
                      : "bg-(--border-subtle)"
                  }`}
                />
              ))}
            </div>
            <span className="text-xs font-medium text-(--text-link)">
              {strength.label}
            </span>
          </div>
        ) : (
          <p className="text-xs text-muted">Must be at least 8 characters.</p>
        )}
      </div>

      {/* Terms */}
      <label className="flex cursor-pointer items-center gap-2.5 text-xs text-secondary">
        <input
          type="checkbox"
          checked={agreed}
          onChange={(e) => setAgreed(e.target.checked)}
          className="h-4 w-4 rounded border-(--border-control) accent-brand-primary"
        />
        <span>
          I agree to the{" "}
          <span className="font-semibold text-primary">Terms</span> &amp;{" "}
          <span className="font-semibold text-primary">Privacy Policy</span>
        </span>
      </label>

      {/* Primary CTA */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-primary px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-deep focus:outline-none focus:ring-2 focus:ring-brand-primary/40 disabled:opacity-60 lg:rounded-xl"
      >
        <span>{isSubmitting ? "Creating account..." : "Create account"}</span>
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

      {/* Switch to Sign In */}
      <p className="pt-2 text-center text-xs text-secondary">
        Already have an account?{" "}
        <button
          type="button"
          onClick={onSwitchToSignIn}
          className="font-semibold text-(--text-link) underline-offset-2 hover:underline"
        >
          Log in
        </button>
      </p>
    </form>
  );
}

import { useEffect, useState } from "react";
import { ArrowLeft, HelpCircle, Sparkles } from "lucide-react";
import type { AuthUser } from "./authApi.ts";
import { SignInForm } from "./SignInForm.tsx";
import { SignUpForm } from "./SignUpForm.tsx";

export type AuthMode = "signin" | "signup";

interface AuthPageProps {
  initialMode?: AuthMode;
  onBack?: () => void;
  onAuthSuccess?: (user: AuthUser) => void;
}

export function AuthPage({
  initialMode = "signin",
  onBack,
  onAuthSuccess,
}: AuthPageProps) {
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [showHelp, setShowHelp] = useState(false);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(min-width: 1024px)").matches
      : false,
  );
  const isSignIn = mode === "signin";

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const formContent = isSignIn ? (
    <SignInForm
      onSwitchToSignUp={() => setMode("signup")}
      onSuccess={(user) => onAuthSuccess?.(user)}
    />
  ) : (
    <SignUpForm
      onSwitchToSignIn={() => setMode("signin")}
      onSuccess={(user) => onAuthSuccess?.(user)}
    />
  );

  if (!isDesktop) {
    return (
      <div className="min-h-screen bg-canvas text-primary">
        {/* ================= MOBILE DESIGN (Image 1) ================= */}
        <div className="relative flex min-h-screen flex-col justify-between overflow-hidden px-5 py-6">
        {/* Soft themed ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-brand-primary/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-brand-accent/20 blur-3xl"
        />

        {/* Mobile Top Bar */}
        <header className="relative z-10 flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            aria-label="Go back"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-(--border-subtle) bg-surface text-primary shadow-xs transition-colors hover:bg-surface-raised"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <span className="font-display text-sm font-semibold text-primary">
            {isSignIn ? "Log in" : "Sign up"}
          </span>
          <button
            type="button"
            onClick={() => setShowHelp((prev) => !prev)}
            aria-label="Help"
            aria-expanded={showHelp}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-(--border-subtle) bg-surface text-secondary shadow-xs transition-colors hover:bg-surface-raised"
          >
            <HelpCircle className="h-4 w-4" aria-hidden="true" />
          </button>
        </header>

        {showHelp && (
          <div
            role="status"
            className="relative z-10 mx-auto mt-3 w-full max-w-sm rounded-2xl border border-(--border-subtle) bg-surface p-3.5 text-xs text-secondary shadow-sm"
          >
            <p className="font-semibold text-primary">Need help?</p>
            <p className="mt-1 leading-relaxed">
              Use your email and a password (at least 8 characters), or sign in
              with Google or GitHub.
            </p>
          </div>
        )}

        {/* Mobile Form Content */}
        <div className="relative z-10 mx-auto my-auto w-full max-w-sm py-6">
          {isSignIn && (
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-primary/10 text-brand-primary ring-1 ring-brand-primary/20">
              <Sparkles className="h-7 w-7" aria-hidden="true" />
            </div>
          )}

          <div className="mb-6 text-center">
            <h1 className="font-display text-2xl font-bold tracking-tight text-primary">
              {isSignIn ? "Welcome back!" : "Create account"}
            </h1>
            <p className="mt-1.5 text-sm text-secondary">
              {isSignIn
                ? "Log in and pick up where your analysis left off."
                : "Start optimizing your resume for your target role."}
            </p>
          </div>

          {formContent}
        </div>

        <div className="h-2" aria-hidden="true" />
      </div>
    </div>
    );
  }

  return (
    <div className="min-h-screen bg-canvas text-primary">
      {/* ================= DESKTOP DESIGN (Image 2) ================= */}
      <div className="grid min-h-screen grid-cols-2">
        {/* Left: Form Panel */}
        <div className="flex flex-col justify-between bg-surface px-12 py-10">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-primary text-white">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </div>
            <span className="font-display text-lg font-bold tracking-tight text-primary">
              Resume Analyzer
            </span>
          </div>

          <div className="mx-auto w-full max-w-md py-8">
            <div className="mb-7">
              <h1 className="font-display text-3xl font-bold tracking-tight text-primary">
                {isSignIn ? "Log in" : "Sign up"}
              </h1>
              <p className="mt-2 text-sm text-secondary">
                {isSignIn
                  ? "Welcome back! Please enter your details."
                  : "Create your account to analyze resumes and build roadmaps."}
              </p>
            </div>

            {formContent}
          </div>

          <p className="text-xs text-muted">
            &copy; {new Date().getFullYear()} Resume Analyzer
          </p>
        </div>

        {/* Right: Themed Visual Panel */}
        <div className="relative flex items-center justify-center overflow-hidden bg-brand-deep p-12 text-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-brand-accent/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-brand-primary/40 blur-3xl"
          />

          <div className="relative z-10 max-w-md space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>AI-Powered Career Intelligence</span>
            </div>

            <h2 className="font-display text-4xl leading-tight font-bold">
              Turn your resume into a targeted career roadmap.
            </h2>

            <p className="text-base leading-relaxed text-white/80">
              Benchmark your skills against real job descriptions, uncover
              high-impact gaps, and get a step-by-step plan to land your next
              role.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

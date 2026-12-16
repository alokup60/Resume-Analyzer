import { LogOut, Sparkles } from "lucide-react";

interface DashboardPageProps {
  onSignOut: () => void;
}

export function DashboardPage({ onSignOut }: DashboardPageProps) {
  return (
    <div className="min-h-screen bg-canvas text-primary">
      <header className="border-b border-border-subtle bg-surface">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-primary text-white">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </div>
            <span className="font-display text-lg font-bold tracking-tight text-primary">
              Dashboard
            </span>
          </div>

          <button
            type="button"
            onClick={onSignOut}
            className="inline-flex items-center gap-2 rounded-xl border border-border-control bg-surface px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-surface-raised"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            <span>Sign out</span>
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="rounded-2xl border border-border-subtle bg-surface p-6 shadow-xs">
          <h1 className="font-display text-2xl font-bold text-primary">
            Welcome to your Dashboard
          </h1>
          <p className="mt-2 text-sm text-secondary">
            You are signed in. Upload a resume or select a target role to begin
            your analysis.
          </p>
        </div>
      </main>
    </div>
  );
}

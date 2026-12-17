import type { ReactNode } from "react";
import { ArrowLeft, type LucideIcon } from "lucide-react";

export interface WorkspaceSectionPlaceholderProps {
  headingId: string;
  badgeLabel: string;
  badgeIcon: LucideIcon;
  badgeTone?: "info" | "mint";
  title: string;
  description: string;
  onBackToDashboard: () => void;
  extraActions?: ReactNode;
}

/**
 * Shared scaffold card for upcoming workspace inner routes.
 */
export function WorkspaceSectionPlaceholder({
  headingId,
  badgeLabel,
  badgeIcon: Icon,
  badgeTone = "info",
  title,
  description,
  onBackToDashboard,
  extraActions,
}: WorkspaceSectionPlaceholderProps) {
  const badgeClass =
    badgeTone === "mint"
      ? "border-status-success-border bg-surface-subtle text-ink dark:text-primary"
      : "border-status-info-border bg-status-info-bg text-status-info-text";

  return (
    <section
      aria-labelledby={headingId}
      className="rounded-2xl border border-border-subtle bg-surface p-6 shadow-xs sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${badgeClass}`}
          >
            <Icon className="size-3.5" aria-hidden="true" />
            {badgeLabel}
          </span>
          <h1 id={headingId} className="mt-3 font-display text-2xl font-bold text-primary">
            {title}
          </h1>
          <p className="mt-1 text-sm text-secondary">{description}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onBackToDashboard}
            className="inline-flex items-center gap-2 rounded-xl border border-border-control bg-surface px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-surface-raised"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span>Back to dashboard</span>
          </button>
          {extraActions}
        </div>
      </div>
    </section>
  );
}

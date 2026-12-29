import type { ReactNode } from "react";

export type BadgeTone = "info" | "success" | "warning" | "error" | "pending";

const TONE_CLASSES: Record<BadgeTone, string> = {
  info: "border-status-info-border bg-status-info-bg text-status-info-text",
  success: "border-status-success-border bg-status-success-bg text-status-success-text",
  warning: "border-status-warning-border bg-status-warning-bg text-status-warning-text",
  error: "border-status-error-border bg-status-error-bg text-status-error-text",
  pending: "border-status-pending-border bg-status-pending-bg text-status-pending-text",
};

export interface BadgeProps {
  tone?: BadgeTone;
  children: ReactNode;
  className?: string;
}

/**
 * Semantic status pill / eyebrow badge using design tokens and .type-caption.
 */
export function Badge({ tone = "info", children, className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 type-caption !font-semibold ${TONE_CLASSES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

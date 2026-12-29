import type { ReactNode } from "react";

export type AlertTone = "info" | "success" | "warning" | "error";

const TONE_CLASSES: Record<AlertTone, string> = {
  info: "border-status-info-border bg-status-info-bg text-status-info-text",
  success: "border-status-success-border bg-status-success-bg text-status-success-text",
  warning: "border-status-warning-border bg-status-warning-bg text-status-warning-text",
  error: "border-status-error-border bg-status-error-bg text-status-error-text",
};

export interface AlertProps {
  tone?: AlertTone;
  children: ReactNode;
  className?: string;
}

/**
 * Accessible inline feedback banner using semantic status tokens and .type-caption.
 */
export function Alert({ tone = "info", children, className = "" }: AlertProps) {
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={`rounded-xl border px-4 py-2.5 type-caption !font-medium ${TONE_CLASSES[tone]} ${className}`}
    >
      {children}
    </div>
  );
}

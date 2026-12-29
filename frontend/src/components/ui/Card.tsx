import type { ReactNode } from "react";

export type CardVariant = "surface" | "raised" | "danger";

const VARIANT_CLASSES: Record<CardVariant, string> = {
  surface: "border-border-subtle bg-surface",
  raised: "border-border-subtle bg-surface-raised",
  danger: "border-status-error-border bg-surface",
};

export interface CardProps {
  variant?: CardVariant;
  padded?: boolean;
  children: ReactNode;
  className?: string;
}

/**
 * Standard surface container aligned with border and elevation tokens.
 */
export function Card({
  variant = "surface",
  padded = true,
  children,
  className = "",
}: CardProps) {
  return (
    <div
      className={`rounded-2xl border shadow-xs ${VARIANT_CLASSES[variant]} ${padded ? "p-6" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

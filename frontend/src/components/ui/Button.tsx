import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary" | "danger" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-primary text-white hover:bg-brand-deep dark:bg-brand-accent dark:text-ink dark:hover:opacity-90",
  secondary:
    "border border-border-control bg-surface text-primary hover:bg-surface-raised",
  danger:
    "border border-status-error-border bg-status-error-bg text-status-error-text hover:opacity-90",
  ghost: "text-secondary hover:bg-surface-raised hover:text-primary",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-3.5 py-2 type-caption !font-semibold rounded-xl gap-1.5",
  md: "px-4 py-2.5 type-body-sm !font-semibold rounded-xl gap-2",
  lg: "px-6 py-3 type-body !font-semibold rounded-xl gap-2",
};

interface SharedButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  children: ReactNode;
  className?: string;
}

export type ButtonProps =
  | (SharedButtonProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined })
  | (SharedButtonProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string });

/**
 * Reusable button/link primitive aligned with Blue + Mint tokens and typography.css scale.
 */
export function Button({
  variant = "primary",
  size = "md",
  isLoading = false,
  children,
  className = "",
  ...rest
}: ButtonProps) {
  const classes = [
    "inline-flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/30 disabled:cursor-not-allowed disabled:opacity-50",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if ("href" in rest && rest.href !== undefined) {
    return (
      <a className={classes} {...rest}>
        {children}
      </a>
    );
  }

  const { type = "button", disabled, ...buttonRest } =
    rest as ButtonHTMLAttributes<HTMLButtonElement>;

  return (
    <button type={type} disabled={disabled || isLoading} className={classes} {...buttonRest}>
      {children}
    </button>
  );
}

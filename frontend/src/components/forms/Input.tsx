import type { InputHTMLAttributes, ReactNode } from "react";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  helperText?: string;
  error?: string;
  rightIcon?: ReactNode;
}

/**
 * Reusable labeled form input aligned with typography.css (.type-eyebrow, .type-body-sm, .type-caption).
 */
export function Input({
  id,
  label,
  helperText,
  error,
  rightIcon,
  className = "",
  ...rest
}: InputProps) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="type-eyebrow block text-secondary">
        {label}
      </label>
      <div className="relative flex items-center">
        <input
          id={id}
          aria-invalid={error ? true : undefined}
          className={`type-body-sm w-full rounded-xl border bg-surface px-3.5 py-2.5 text-primary placeholder:text-muted focus:border-(--focus-indicator) focus:outline-none focus:ring-2 focus:ring-brand-primary/20 disabled:bg-canvas disabled:text-secondary ${
            error ? "border-status-error-border" : "border-border-subtle"
          } ${rightIcon ? "pr-10" : ""} ${className}`}
          {...rest}
        />
        {rightIcon && (
          <span className="pointer-events-none absolute right-3.5 text-muted">{rightIcon}</span>
        )}
      </div>
      {error ? (
        <p role="alert" className="type-caption text-status-error-text">
          {error}
        </p>
      ) : helperText ? (
        <p className="type-caption text-muted">{helperText}</p>
      ) : null}
    </div>
  );
}

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps {
  id?: string;
  label?: string;
  value: string;
  options: readonly SelectOption[];
  onChange: (value: string) => void;
  helperText?: string;
  error?: string;
  variant?: "default" | "pill";
  size?: "xs" | "sm" | "md";
  disabled?: boolean;
  "aria-label"?: string;
  className?: string;
}

/**
 * Custom theme-aware dropdown select (no native OS popup) with keyboard support and design tokens.
 */
export function Select({
  id,
  label,
  value,
  options,
  onChange,
  helperText,
  error,
  variant = "default",
  size = "md",
  disabled = false,
  "aria-label": ariaLabel,
  className = "",
}: SelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selected = options.find((opt) => opt.value === value) ?? options[0];

  useEffect(() => {
    if (!isOpen) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    const handleClose = () => setIsOpen(false);

    document.addEventListener("mousedown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("scroll", handleClose, true);
    window.addEventListener("resize", handleClose);
    window.addEventListener("blur", handleClose);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("scroll", handleClose, true);
      window.removeEventListener("resize", handleClose);
      window.removeEventListener("blur", handleClose);
    };
  }, [isOpen]);

  const textClass =
    size === "xs"
      ? "type-micro"
      : size === "sm" || variant === "pill"
        ? "type-caption"
        : "type-body-sm";
  const triggerClasses =
    variant === "pill"
      ? `${textClass} inline-flex items-center justify-between gap-1.5 whitespace-nowrap rounded-full border border-border-control bg-surface ${size === "xs" ? "px-2.5 py-1" : size === "sm" ? "px-3 py-1" : "px-3.5 py-1.5"
      } !font-semibold text-primary shadow-xs transition-colors hover:bg-surface-raised focus:border-(--focus-indicator) focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/25 disabled:cursor-not-allowed disabled:opacity-50`
      : `${textClass} inline-flex w-full items-center justify-between gap-2 whitespace-nowrap rounded-xl border bg-surface px-3.5 py-2.5 text-primary shadow-xs transition-colors hover:bg-surface-raised focus:border-(--focus-indicator) focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/25 disabled:cursor-not-allowed disabled:bg-canvas disabled:text-secondary ${error ? "border-status-error-border" : "border-border-subtle"
      }`;

  return (
    <div
      ref={containerRef}
      className={`relative min-w-0 ${variant === "pill" ? "inline-flex flex-col" : "space-y-1.5"} ${className}`}
    >
      {label && (
        <label htmlFor={id} className="type-eyebrow block text-secondary">
          {label}
        </label>
      )}

      <button
        id={id}
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={ariaLabel}
        onClick={() => setIsOpen((prev) => !prev)}
        className={triggerClasses}
      >
        <span className="min-w-0 truncate">{selected?.label ?? value}</span>
        <ChevronDown
          className={`size-3.5 shrink-0 text-muted transition-transform ${isOpen ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <ul
          role="listbox"
          className="absolute top-full right-0 z-30 mt-1.5 min-w-max overflow-hidden rounded-xl border border-border-subtle bg-surface p-1 shadow-lg"
        >
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <li key={opt.value} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(opt.value);
                    setIsOpen(false);
                  }}
                  className={`${textClass} flex w-full items-center justify-between gap-3 whitespace-nowrap rounded-lg px-3 py-1.5 text-left transition-colors ${isSelected
                    ? "bg-status-info-bg !font-semibold text-status-info-text"
                    : "text-primary hover:bg-surface-raised"
                    }`}
                >
                  <span>{opt.label}</span>
                  {isSelected && <Check className="size-3.5 shrink-0" aria-hidden="true" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}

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

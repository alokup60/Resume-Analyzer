export interface BrandMarkProps {
  wordmark?: "lowercase" | "title";
}

/**
 * Shared Resume Analyzer rounded-square badge and wordmark.
 */
export function BrandMark({ wordmark = "title" }: BrandMarkProps) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span
        aria-hidden="true"
        className="inline-flex size-8 items-center justify-center rounded-lg bg-brand-primary font-display text-base font-bold text-white dark:bg-brand-accent dark:text-ink"
      >
        R
      </span>
      {wordmark === "lowercase" ? (
        <span className="font-display text-lg font-bold tracking-tight text-primary">
          resume <span className="text-brand-primary dark:text-link">analyzer</span>
        </span>
      ) : (
        <span className="font-display text-lg font-bold tracking-tight text-primary">
          Resume Analyzer
        </span>
      )}
    </span>
  );
}

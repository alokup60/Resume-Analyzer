interface PageLoaderProps {
  message?: string;
}

/**
 * Branded loading screen shown during route transitions or initial session checks.
 */
export function PageLoader({ message = "Loading Resume Analyzer..." }: PageLoaderProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[50vh] flex-col items-center justify-center gap-4 px-4 py-16"
    >
      <div className="relative size-10">
        <span className="absolute inset-0 rounded-full border-2 border-border-subtle" />
        <span className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-brand-primary dark:border-t-brand-accent" />
      </div>
      <p className="text-sm font-medium text-secondary">{message}</p>
    </div>
  );
}

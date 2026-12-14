import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export interface ScrollToTopButtonProps {
  threshold?: number;
}

/**
 * Floating back-to-top button that appears after scrolling and returns focus/viewport to the top.
 */
export function ScrollToTopButton({ threshold = 300 }: ScrollToTopButtonProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => {
      setIsVisible(window.scrollY > threshold);
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, [threshold]);

  if (!isVisible) {
    return null;
  }

  const handleClick = () => {
    const prefersReducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Back to top"
      title="Back to top"
      className="fixed right-6 bottom-6 z-40 inline-flex size-11 items-center justify-center rounded-full border border-border-subtle bg-brand-primary text-white shadow-lg transition-transform hover:-translate-y-0.5 hover:opacity-95 dark:bg-brand-accent dark:text-ink"
    >
      <ArrowUp className="size-5" aria-hidden="true" />
    </button>
  );
}

import { useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "../../hooks/useTheme.ts";
import { BrandMark } from "./BrandMark.tsx";

export interface NavItem {
  label: string;
  href: string;
}

const DEFAULT_NAV_ITEMS: readonly NavItem[] = [
  { label: "Features", href: "#features" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export interface NavbarProps {
  navItems?: readonly NavItem[];
  activeHref?: string;
  signInHref?: string;
  getStartedHref?: string;
}

/**
 * Public site navigation bar with brand mark, primary links, theme switcher, and auth CTAs.
 */
export function Navbar({
  navItems = DEFAULT_NAV_ITEMS,
  activeHref,
  signInHref = "#signin",
  getStartedHref = "#get-started",
}: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isDark = theme === "dark";
  const themeLabel = isDark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-surface">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="/" className="inline-flex shrink-0 items-center rounded-lg py-1">
          <BrandMark wordmark="lowercase" />
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={
                  isActive
                    ? "rounded-md px-1 py-1 text-sm font-semibold text-brand-primary underline decoration-2 underline-offset-8 dark:text-link"
                    : "rounded-md px-1 py-1 text-sm font-medium text-secondary transition-colors hover:text-primary"
                }
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 md:gap-4">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={themeLabel}
            aria-pressed={isDark}
            className="inline-flex size-9 items-center justify-center rounded-full border border-border-control bg-surface text-secondary transition-colors hover:bg-surface-subtle hover:text-ink dark:hover:text-primary"
          >
            {isDark ? (
              <Sun className="size-4" aria-hidden="true" />
            ) : (
              <Moon className="size-4" aria-hidden="true" />
            )}
          </button>

          <div className="hidden items-center gap-4 md:flex">
            <a
              href={signInHref}
              className="rounded-lg px-2 py-2 text-sm font-semibold text-primary transition-colors hover:text-link"
            >
              Sign in
            </a>

            <a
              href={getStartedHref}
              className="inline-flex items-center justify-center rounded-xl bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-95 dark:bg-brand-accent dark:text-ink"
            >
              Get started
            </a>
          </div>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-primary-nav"
            className="inline-flex size-9 items-center justify-center rounded-lg border border-border-control bg-surface text-primary md:hidden"
          >
            {isMobileMenuOpen ? (
              <X className="size-4" aria-hidden="true" />
            ) : (
              <Menu className="size-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {isMobileMenuOpen ? (
        <nav
          id="mobile-primary-nav"
          aria-label="Mobile navigation"
          className="border-t border-border-subtle bg-surface px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-2">
            {navItems.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={
                    isActive
                      ? "rounded-lg border-l-4 border-brand-primary bg-surface-subtle px-3 py-2 text-sm font-semibold text-ink dark:border-brand-accent dark:text-primary"
                      : "rounded-lg px-3 py-2 text-sm font-medium text-secondary hover:bg-surface-raised hover:text-primary"
                  }
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          <div className="mt-4 flex flex-col gap-2 border-t border-border-subtle pt-4">
            <a
              href={signInHref}
              onClick={() => setIsMobileMenuOpen(false)}
              className="rounded-lg border border-border-control bg-surface px-4 py-2.5 text-center text-sm font-semibold text-primary"
            >
              Sign in
            </a>
            <a
              href={getStartedHref}
              onClick={() => setIsMobileMenuOpen(false)}
              className="rounded-xl bg-brand-primary px-4 py-2.5 text-center text-sm font-semibold text-white dark:bg-brand-accent dark:text-ink"
            >
              Get started
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}

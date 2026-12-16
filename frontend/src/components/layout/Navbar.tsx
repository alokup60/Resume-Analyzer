import { useState } from "react";
import { ChevronRight, Menu, Moon, Sun, X } from "lucide-react";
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
  isAuthenticated?: boolean;
  onSignInClick?: () => void;
  onGetStartedClick?: () => void;
  onDashboardClick?: () => void;
}

/**
 * Public site navigation bar with brand mark, primary links, theme switcher, and auth CTAs.
 */
export function Navbar({
  navItems = DEFAULT_NAV_ITEMS,
  activeHref,
  signInHref = "#signin",
  getStartedHref = "#get-started",
  isAuthenticated = false,
  onSignInClick,
  onGetStartedClick,
  onDashboardClick,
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
            {isAuthenticated ? (
              <a
                href="/dashboard"
                onClick={(e) => {
                  if (onDashboardClick) {
                    e.preventDefault();
                    onDashboardClick();
                  }
                }}
                className="inline-flex items-center justify-center rounded-xl bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-95 dark:bg-brand-accent dark:text-ink"
              >
                Dashboard
              </a>
            ) : (
              <>
                <a
                  href={signInHref}
                  onClick={(e) => {
                    if (onSignInClick) {
                      e.preventDefault();
                      onSignInClick();
                    }
                  }}
                  className="rounded-lg px-2 py-2 text-sm font-semibold text-primary transition-colors hover:text-link"
                >
                  Sign in
                </a>

                <a
                  href={getStartedHref}
                  onClick={(e) => {
                    if (onGetStartedClick) {
                      e.preventDefault();
                      onGetStartedClick();
                    }
                  }}
                  className="inline-flex items-center justify-center rounded-xl bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-95 dark:bg-brand-accent dark:text-ink"
                >
                  Get started
                </a>
              </>
            )}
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
          className="border-t border-border-subtle bg-surface/95 px-4 pt-3 pb-5 shadow-lg backdrop-blur-md md:hidden"
        >
          <div className="flex flex-col gap-1">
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
                      ? "flex items-center justify-between rounded-xl bg-surface-subtle px-3.5 py-2.5 text-sm font-semibold text-brand-primary dark:text-primary"
                      : "flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-secondary transition-colors hover:bg-surface-raised hover:text-primary"
                  }
                >
                  <span>{item.label}</span>
                  <ChevronRight
                    className="size-4 opacity-50"
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </div>

          {isAuthenticated ? (
            <div className="mt-4 border-t border-border-subtle pt-4">
              <a
                href="/dashboard"
                onClick={(e) => {
                  setIsMobileMenuOpen(false);
                  if (onDashboardClick) {
                    e.preventDefault();
                    onDashboardClick();
                  }
                }}
                className="flex w-full items-center justify-center rounded-xl bg-brand-primary px-4 py-2.5 text-sm font-semibold text-white dark:bg-brand-accent dark:text-ink"
              >
                Dashboard
              </a>
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-border-subtle pt-4">
              <a
                href={signInHref}
                onClick={(e) => {
                  setIsMobileMenuOpen(false);
                  if (onSignInClick) {
                    e.preventDefault();
                    onSignInClick();
                  }
                }}
                className="inline-flex items-center justify-center rounded-xl border border-border-control bg-surface px-4 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-surface-raised"
              >
                Sign in
              </a>
              <a
                href={getStartedHref}
                onClick={(e) => {
                  setIsMobileMenuOpen(false);
                  if (onGetStartedClick) {
                    e.preventDefault();
                    onGetStartedClick();
                  }
                }}
                className="inline-flex items-center justify-center rounded-xl bg-brand-primary px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-opacity hover:opacity-95 dark:bg-brand-accent dark:text-ink"
              >
                Get started
              </a>
            </div>
          )}
        </nav>
      ) : null}
    </header>
  );
}

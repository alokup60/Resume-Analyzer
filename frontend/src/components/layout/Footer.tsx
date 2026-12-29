import { BrandMark } from "./BrandMark.tsx";

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  heading: string;
  links: readonly FooterLink[];
}

const DEFAULT_FOOTER_COLUMNS: readonly FooterColumn[] = [
  {
    heading: "Product",
    links: [
      { label: "Features", href: "/#features" },
      { label: "How it works", href: "/#how-it-works" },
      { label: "About", href: "/about" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "FAQ", href: "/#faq" },
      { label: "Contact", href: "/contact" },
      { label: "Support", href: "/support" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy policy", href: "/privacy" },
      { label: "Terms of use", href: "/terms" },
    ],
  },
];

export interface FooterProps {
  columns?: readonly FooterColumn[];
  year?: number;
}

/**
 * Public site footer with brand summary, grouped navigation columns, and legal/tagline row.
 */
export function Footer({ columns = DEFAULT_FOOTER_COLUMNS, year = 2026 }: FooterProps) {
  return (
    <footer className="border-t border-border-subtle bg-canvas">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="/" className="inline-flex rounded-lg py-1">
              <BrandMark wordmark="title" />
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-secondary">
              A clearer way to understand your skills, show your evidence, and plan your next step.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            {columns.map((column) => (
              <nav key={column.heading} aria-label={`${column.heading} links`}>
                <h2 className="text-xs font-semibold tracking-wider text-muted uppercase">
                  {column.heading}
                </h2>
                <ul className="mt-4 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className="rounded text-sm text-secondary transition-colors hover:text-link"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-border-subtle pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {year} Resume Analyzer. All rights reserved.</p>
          <p>Built for clarity. Designed for progress.</p>
        </div>
      </div>
    </footer>
  );
}

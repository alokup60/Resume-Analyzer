export interface CreatorSectionProps {
  name?: string;
  twitterUrl?: string;
  githubUrl?: string;
  portraitSrc?: string;
}

/**
 * Landing page creator story section with theme-aware portrait card, narrative, and social links.
 */
export function CreatorSection({
  name = "Alok Raj Singh",
  twitterUrl = "https://x.com",
  githubUrl = "https://github.com/alokup60/Resume-Analyzer",
  portraitSrc = "/images/profile-image.jpeg",
}: CreatorSectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="creator-section-heading"
      className="px-4 py-14 sm:px-6 sm:py-16"
    >
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <span className="inline-flex items-center rounded-full border border-status-info-border bg-status-info-bg px-3.5 py-1 text-xs font-medium text-status-info-text">
            The Story Behind Resume Analyzer
          </span>

          <h2
            id="creator-section-heading"
            className="mt-4 font-display text-3xl font-bold tracking-tight text-brand-primary sm:text-4xl dark:text-link"
          >
            Meet the Creator
          </h2>
        </div>

        <div className="mt-12 grid items-center gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="mx-auto w-full max-w-xs overflow-hidden rounded-2xl border border-border-subtle bg-surface p-2.5 shadow-md">
              {portraitSrc ? (
                <img
                  src={portraitSrc}
                  alt={`Portrait of ${name}, creator of Resume Analyzer`}
                  className="aspect-[8/9] w-full rounded-xl object-cover"
                />
              ) : (
                <svg
                  role="img"
                  aria-label={`Portrait illustration of ${name}, creator of Resume Analyzer`}
                  viewBox="0 0 320 360"
                  fill="none"
                  className="aspect-[8/9] w-full rounded-xl"
                >
                  <rect width="320" height="360" rx="16" fill="var(--surface-subtle)" />
                  <circle cx="255" cy="70" r="46" fill="var(--brand-accent)" fillOpacity="0.22" />
                  <circle cx="65" cy="290" r="56" fill="var(--brand-primary)" fillOpacity="0.18" />
                  <rect
                    x="28"
                    y="28"
                    width="264"
                    height="304"
                    rx="14"
                    fill="var(--surface-canvas)"
                    stroke="var(--border-subtle)"
                    strokeWidth="2"
                  />
                  <circle cx="160" cy="142" r="48" fill="var(--brand-primary)" />
                  <path
                    d="M78 294c0-45.287 36.713-82 82-82s82 36.713 82 82"
                    fill="var(--brand-deep)"
                  />
                  <circle cx="160" cy="134" r="22" fill="var(--surface-canvas)" />
                  <path
                    d="M126 186c8.5-14 20.5-20 34-20s25.5 6 34 20"
                    stroke="var(--surface-canvas)"
                    strokeWidth="10"
                    strokeLinecap="round"
                  />
                  <rect
                    x="96"
                    y="254"
                    width="128"
                    height="28"
                    rx="14"
                    fill="var(--surface-default)"
                    stroke="var(--border-subtle)"
                    strokeWidth="1.5"
                  />
                  <circle cx="116" cy="268" r="5" fill="var(--brand-accent)" />
                  <rect
                    x="129"
                    y="264"
                    width="76"
                    height="8"
                    rx="4"
                    fill="var(--text-primary)"
                    fillOpacity="0.82"
                  />
                </svg>
              )}
            </div>
          </div>

          <div className="md:col-span-7">
            <h3 className="font-display text-2xl font-bold text-brand-primary dark:text-link">
              Why I Built Resume Analyzer
            </h3>

            <div className="mt-4 space-y-4 text-base leading-relaxed text-secondary">
              <p>
                Hi, I&apos;m {name}! While preparing for software engineering roles, I saw how hard
                it was to tell which resume bullets actually proved the skills job descriptions
                asked for.
              </p>
              <p>
                Resume Analyzer is built to give developers and students transparent,
                evidence-backed skill-gap analysis and a structured learning roadmap—without vague
                scores or cluttered enterprise portals.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={twitterUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-status-info-border bg-status-info-bg px-4 py-2 text-sm font-semibold text-status-info-text transition-opacity hover:opacity-90"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="size-4 shrink-0"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
                Twitter
              </a>

              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-status-success-border bg-surface-subtle px-4 py-2 text-sm font-semibold text-ink transition-opacity hover:opacity-90 dark:text-primary"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="size-4 shrink-0"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  />
                </svg>
                GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

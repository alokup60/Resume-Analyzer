import { ArrowRight } from "lucide-react";

interface FeaturePill {
  label: string;
  className: string;
}

const FEATURE_PILLS: readonly FeaturePill[] = [
  {
    label: "Evidence-Backed",
    className: "border-status-info-border bg-status-info-bg text-status-info-text",
  },
  {
    label: "ATS-Optimized",
    className: "border-border-subtle bg-surface-subtle text-ink dark:text-primary",
  },
  {
    label: "Role-Matched",
    className: "border-status-success-border bg-status-success-bg text-status-success-text",
  },
  {
    label: "Privacy-First",
    className: "border-status-pending-border bg-status-pending-bg text-status-pending-text",
  },
];

interface CommunityAvatar {
  initials: string;
  className: string;
}

const COMMUNITY_AVATARS: readonly CommunityAvatar[] = [
  { initials: "JD", className: "bg-brand-primary text-white" },
  { initials: "SR", className: "bg-brand-deep text-white" },
  { initials: "KL", className: "bg-status-success text-white dark:text-ink" },
  { initials: "MR", className: "bg-brand-accent text-ink" },
];

/**
 * Landing page hero section with editorial headline, trust card, and floating resume preview cards.
 */
export function HeroSection() {
  return (
    <section aria-labelledby="landing-hero-heading" className="px-4 py-12 sm:px-6 lg:py-18">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <h1
            id="landing-hero-heading"
            className="font-display text-4xl font-bold tracking-tight text-primary sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]"
          >
            Evidence-backed{" "}
            <span className="block text-brand-primary dark:text-link">Resume Analysis</span>{" "}
            <span className="block">that lands you tech jobs</span>
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-secondary sm:text-lg">
            Analyze your resume against target roles in under 10 minutes. Spot missing skills with
            clear evidence and build a focused learning roadmap.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="/analyses/new"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-primary px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-95 dark:bg-brand-accent dark:text-ink"
            >
              Analyze Resume
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>

            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center rounded-xl border border-border-control bg-surface px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-surface-raised"
            >
              See How It Works
            </a>
          </div>

          <ul aria-label="Key highlights" className="mt-6 flex flex-wrap items-center gap-2">
            {FEATURE_PILLS.map((pill) => (
              <li
                key={pill.label}
                className={`rounded-full border px-3 py-1 text-xs font-medium ${pill.className}`}
              >
                {pill.label}
              </li>
            ))}
          </ul>

          <div className="mt-8 rounded-2xl border border-border-subtle bg-surface p-4 shadow-sm sm:p-5">
            <div className="flex items-start gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-full border border-border-subtle bg-surface-subtle font-display text-sm font-bold text-ink dark:border-brand-accent/40 dark:text-primary">
                500+
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-primary">Join our growing community</p>
                <p className="mt-0.5 text-xs text-secondary">
                  Trusted by over 500 tech professionals preparing for target roles
                </p>
                <p className="mt-1.5 text-xs italic text-link">
                  &ldquo;Pinpointed my exact cloud and system-design gaps in minutes.&rdquo; — Sarah
                  K.
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-2.5">
                  <div className="flex -space-x-1.5" aria-hidden="true">
                    {COMMUNITY_AVATARS.map((avatar) => (
                      <span
                        key={avatar.initials}
                        className={`inline-flex size-6 items-center justify-center rounded-full border-2 border-surface text-[10px] font-bold ${avatar.className}`}
                      >
                        {avatar.initials}
                      </span>
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-link">496+</span>
                  <span className="text-xs text-muted">Active this month</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-lg lg:col-span-6 lg:max-w-none lg:px-4">
          <div className="relative mx-auto max-w-md">
            {/* Primary resume document preview */}
            <div
              aria-label="Sample resume analysis preview"
              className="animate-float-slow overflow-hidden rounded-2xl border border-border-subtle bg-surface shadow-lg"
            >
              <div className="flex h-8 items-center justify-between bg-brand-primary px-4">
                <div className="h-3.5 w-36 rounded bg-white/80" aria-hidden="true" />
                <span className="text-[11px] font-semibold text-white">78% Role Match</span>
              </div>

              <div className="space-y-6 p-6" aria-hidden="true">
                <div className="space-y-2.5">
                  <div className="h-3 w-full rounded bg-border-subtle" />
                  <div className="h-3 w-11/12 rounded bg-border-subtle" />
                  <div className="h-3 w-4/5 rounded bg-border-subtle" />
                </div>

                <div className="space-y-2.5">
                  <div className="h-4 w-28 rounded bg-status-info-bg" />
                  <div className="h-3 w-full rounded bg-border-subtle" />
                  <div className="h-3 w-11/12 rounded bg-border-subtle" />
                  <div className="h-3 w-5/6 rounded bg-border-subtle" />
                </div>

                <div className="space-y-3">
                  <div className="h-4 w-24 rounded bg-status-info-bg" />
                  <div className="flex flex-wrap gap-2">
                    <span className="h-2.5 w-10 rounded-full bg-status-info-bg" />
                    <span className="h-2.5 w-12 rounded-full bg-status-info-bg" />
                    <span className="h-2.5 w-9 rounded-full bg-status-info-bg" />
                    <span className="h-2.5 w-14 rounded-full bg-brand-accent" />
                    <span className="h-2.5 w-11 rounded-full bg-surface-subtle" />
                  </div>
                </div>

                <div className="space-y-2.5 pt-1">
                  <div className="h-4 w-28 rounded bg-status-info-bg" />
                  <div className="h-3 w-full rounded bg-border-subtle" />
                  <div className="h-3 w-5/6 rounded bg-border-subtle" />
                </div>
              </div>
            </div>

            {/* Top-right floating card: Technical evidence */}
            <div className="mt-4 sm:absolute sm:-top-5 sm:-right-4 sm:mt-0 sm:w-52 sm:rotate-3">
              <div className="animate-float overflow-hidden rounded-xl border border-border-subtle bg-surface-raised shadow-md">
                <div className="flex h-6 items-center bg-status-success px-3" aria-hidden="true">
                  <div className="h-2.5 w-20 rounded bg-white/80" />
                </div>
                <div className="space-y-2 p-3">
                  <div className="space-y-1.5" aria-hidden="true">
                    <div className="h-2 w-full rounded bg-border-subtle" />
                    <div className="h-2 w-4/5 rounded bg-border-subtle" />
                    <div className="h-2 w-3/4 rounded bg-brand-accent/70" />
                    <div className="h-2 w-5/6 rounded bg-border-subtle" />
                  </div>
                  <div className="flex justify-end pt-3">
                    <span className="rounded border border-status-success-border bg-status-success-bg px-2 py-0.5 text-[11px] font-semibold text-status-success-text">
                      Technical
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom-left floating card: Tailored roadmap */}
            <div className="mt-4 sm:absolute sm:-bottom-5 sm:-left-4 sm:mt-0 sm:w-52 sm:-rotate-3">
              <div className="animate-float-delayed overflow-hidden rounded-xl border border-border-subtle bg-surface-raised shadow-md">
                <div className="flex h-6 items-center bg-brand-deep px-3" aria-hidden="true">
                  <div className="h-2.5 w-20 rounded bg-white/80" />
                </div>
                <div className="space-y-2 p-3">
                  <div className="space-y-1.5" aria-hidden="true">
                    <div className="h-2 w-full rounded bg-border-subtle" />
                    <div className="h-2 w-4/5 rounded bg-border-subtle" />
                    <div className="h-2 w-3/4 rounded bg-status-info-bg" />
                    <div className="h-2 w-5/6 rounded bg-border-subtle" />
                  </div>
                  <div className="flex justify-end pt-3">
                    <span className="rounded border border-status-info-border bg-status-info-bg px-2 py-0.5 text-[11px] font-semibold text-status-info-text">
                      Tailored
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Compass, FileSearch, Layers, Target, type LucideIcon } from "lucide-react";

interface FeatureCard {
  title: string;
  description: string;
  icon: LucideIcon;
  iconTileClass: string;
}

const FEATURE_CARDS: readonly FeatureCard[] = [
  {
    title: "Evidence-Backed Scoring",
    description:
      "See exactly which resume bullets prove each required competency instead of relying on opaque scores.",
    icon: FileSearch,
    iconTileClass: "border-status-info-border bg-status-info-bg text-status-info-text",
  },
  {
    title: "Role-Specific Benchmarks",
    description:
      "Compare your experience against curated skill expectations for internships, backend, frontend, or full-stack roles.",
    icon: Target,
    iconTileClass: "border-status-success-border bg-surface-subtle text-ink dark:text-primary",
  },
  {
    title: "Skill-Gap Breakdown",
    description:
      "Separate verified strengths from missing competencies so you know precisely what needs focus next.",
    icon: Layers,
    iconTileClass: "border-status-warning-border bg-status-warning-bg text-status-warning-text",
  },
  {
    title: "Actionable Roadmaps",
    description:
      "Convert identified gaps into practical study milestones and projects with manual progress tracking.",
    icon: Compass,
    iconTileClass: "border-status-success-border bg-status-success-bg text-status-success-text",
  },
];

/**
 * Landing page features overview section highlighting core Resume Analyzer capabilities.
 */
export function FeaturesSection() {
  return (
    <section
      id="features"
      aria-labelledby="features-section-heading"
      className="px-4 py-14 sm:px-6 sm:py-16"
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <span className="inline-flex items-center rounded-full border border-status-info-border bg-status-info-bg px-3.5 py-1 text-xs font-medium text-status-info-text">
            Core Capabilities
          </span>

          <h2
            id="features-section-heading"
            className="mt-4 font-display text-3xl font-bold tracking-tight text-brand-primary sm:text-4xl dark:text-link"
          >
            Everything You Need to Bridge Skill Gaps
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-base text-secondary">
            Evidence-backed resume analysis, target-role benchmarking, and structured learning plans
            in one calm workspace.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURE_CARDS.map((feature) => {
            const Icon = feature.icon;
            return (
              <article
                key={feature.title}
                className="rounded-2xl border border-border-subtle bg-surface p-6 shadow-xs transition-colors hover:border-border-control"
              >
                <div
                  className={`inline-flex size-11 items-center justify-center rounded-xl border ${feature.iconTileClass}`}
                >
                  <Icon className="size-5" aria-hidden="true" />
                </div>

                <h3 className="mt-5 font-display text-lg font-bold text-primary">
                  {feature.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-secondary">{feature.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

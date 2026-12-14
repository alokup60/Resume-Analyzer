import { Check, Sparkles } from "lucide-react";

interface PricingPlan {
  id: string;
  tier: string;
  price: string;
  period?: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  featured: boolean;
  popularLabel?: string;
  features: readonly string[];
}

const PRICING_PLANS: readonly PricingPlan[] = [
  {
    id: "free",
    tier: "Free",
    price: "$0",
    description: "Self-host or use with your own API keys",
    ctaLabel: "Get Started",
    ctaHref: "#get-started-free",
    featured: false,
    features: [
      "Use your own API keys",
      "2 base resumes",
      "5 tailored analyses",
      "Self-host option available",
    ],
  },
  {
    id: "pro",
    tier: "Pro",
    price: "$20",
    period: "/month",
    description: "Enhanced features for serious job seekers",
    ctaLabel: "Get Started",
    ctaHref: "#get-started-pro",
    featured: true,
    popularLabel: "Most Popular",
    features: [
      "Access to all premium AI models",
      "Unlimited base resumes",
      "Unlimited tailored analyses",
      "Full skill-gap & learning roadmaps",
    ],
  },
];

/**
 * Landing page pricing comparison section with Free and featured Pro tiers.
 */
export function PricingSection({ plans = PRICING_PLANS }: { plans?: readonly PricingPlan[] }) {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-section-heading"
      className="px-4 py-14 sm:px-6 sm:py-16"
    >
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <span className="inline-flex items-center rounded-full border border-status-success-border bg-surface-subtle px-3.5 py-1 text-xs font-medium text-ink dark:text-primary">
            Simple Pricing
          </span>

          <h2
            id="pricing-section-heading"
            className="mt-4 font-display text-3xl font-bold tracking-tight text-brand-primary sm:text-4xl dark:text-link"
          >
            Choose Your Plan
          </h2>

          <p className="mx-auto mt-3 max-w-lg text-base text-secondary">
            Select the perfect plan for your needs with transparent pricing and no hidden fees
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-4xl gap-8 md:grid-cols-2">
          {plans.map((plan) => (
            <article
              key={plan.id}
              aria-label={`${plan.tier} plan`}
              className={
                plan.featured
                  ? "relative overflow-hidden rounded-2xl border border-brand-primary bg-status-info-bg p-8 shadow-md dark:border-brand-accent/60 dark:bg-surface-raised"
                  : "relative overflow-hidden rounded-2xl border border-border-subtle bg-surface p-8 shadow-sm"
              }
            >
              {plan.featured ? (
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 bg-brand-primary dark:bg-brand-accent"
                />
              ) : null}

              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-full border border-status-info-border bg-status-info-bg px-3 py-1 text-xs font-semibold text-status-info-text">
                  {plan.tier}
                </span>

                {plan.popularLabel ? (
                  <span className="inline-flex items-center gap-1 rounded-full border border-status-info-border bg-status-info-bg px-3 py-1 text-xs font-semibold text-status-info-text">
                    <Sparkles className="size-3.5" aria-hidden="true" />
                    {plan.popularLabel}
                  </span>
                ) : null}
              </div>

              <div className="mt-6 flex items-baseline gap-1">
                <span className="font-display text-4xl font-bold tracking-tight text-brand-primary dark:text-link">
                  {plan.price}
                </span>
                {plan.period ? (
                  <span className="text-sm font-medium text-secondary">{plan.period}</span>
                ) : null}
              </div>

              <p className="mt-2 text-sm text-secondary">{plan.description}</p>

              <a
                href={plan.ctaHref}
                className={
                  plan.featured
                    ? "mt-6 inline-flex w-full items-center justify-center rounded-xl bg-brand-primary px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-95 dark:bg-brand-accent dark:text-ink"
                    : "mt-6 inline-flex w-full items-center justify-center rounded-xl border border-border-control bg-surface px-5 py-3 text-sm font-semibold text-brand-primary transition-colors hover:bg-surface-raised dark:text-link"
                }
              >
                {plan.ctaLabel}
              </a>

              <ul className="mt-8 space-y-3.5">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className={
                      plan.featured
                        ? "flex items-start gap-2.5 text-sm font-semibold text-primary"
                        : "flex items-start gap-2.5 text-sm text-primary"
                    }
                  >
                    <Check
                      className="mt-0.5 size-4 shrink-0 text-status-success"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

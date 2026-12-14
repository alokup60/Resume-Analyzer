import { CheckCircle2, SlidersHorizontal, Upload, type LucideIcon } from "lucide-react";

interface WorkflowStep {
  stepNumber: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

const WORKFLOW_STEPS: readonly WorkflowStep[] = [
  {
    stepNumber: "01",
    title: "Upload Your Resume",
    description:
      "Add a text-searchable resume so key projects, experience, and technical skills are extracted cleanly within your private session.",
    icon: Upload,
  },
  {
    stepNumber: "02",
    title: "Select a Target Role",
    description:
      "Choose or customize the role you are targeting so the analysis weighs the competencies hiring teams expect.",
    icon: SlidersHorizontal,
  },
  {
    stepNumber: "03",
    title: "Review Gaps & Roadmap",
    description:
      "Inspect matched evidence, prioritized skill gaps, and a step-by-step learning roadmap you can track at your own pace.",
    icon: CheckCircle2,
  },
];

/**
 * Landing page step-by-step workflow section explaining how Resume Analyzer works.
 */
export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="px-4 py-14 sm:px-6 sm:py-16"
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <span className="inline-flex items-center rounded-full border border-status-success-border bg-surface-subtle px-3.5 py-1 text-xs font-medium text-ink dark:text-primary">
            How It Works
          </span>

          <h2
            id="how-it-works-heading"
            className="mt-4 font-display text-3xl font-bold tracking-tight text-brand-primary sm:text-4xl dark:text-link"
          >
            From Resume to Roadmap in Three Steps
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-base text-secondary">
            Upload once, benchmark against a target role, and turn findings into concrete next
            steps.
          </p>
        </div>

        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {WORKFLOW_STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <li
                key={step.stepNumber}
                className="flex flex-col rounded-2xl border border-border-subtle bg-surface p-6 shadow-xs"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex size-9 items-center justify-center rounded-lg bg-brand-primary font-display text-sm font-bold text-white dark:bg-brand-accent dark:text-ink">
                    {step.stepNumber}
                  </span>

                  <span className="inline-flex size-9 items-center justify-center rounded-lg border border-border-subtle bg-surface-raised text-secondary">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-bold text-primary">{step.title}</h3>

                <p className="mt-2 text-sm leading-relaxed text-secondary">{step.description}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

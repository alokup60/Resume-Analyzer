import { ArrowRight, Code2, ShieldCheck, Sparkles, Target } from "lucide-react";
import { Badge, Button, Card } from "../../components/ui/index.ts";

const PILLARS = [
  {
    icon: Target,
    title: "Evidence over guesswork",
    description:
      "Every skill match and gap is tied directly to what is actually present in your resume and the target role.",
  },
  {
    icon: Sparkles,
    title: "AI with guardrails",
    description:
      "Evaluations run through Google Gemini with strict schema validation and deterministic fallbacks.",
  },
  {
    icon: ShieldCheck,
    title: "Privacy-first architecture",
    description:
      "HttpOnly cookies, refresh-token rotation, Cloudflare Turnstile, and isolated user storage protect your data.",
  },
  {
    icon: Code2,
    title: "Built for engineers",
    description:
      "Clean React + TypeScript frontend paired with an Express + MongoDB + Cloudflare R2 backend.",
  },
] as const;

export function AboutPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
      <div className="max-w-2xl">
        <Badge tone="info">About Resume Analyzer</Badge>
        <h1 className="type-page-title mt-4 text-primary sm:text-4xl">
          Turning static resumes into actionable career roadmaps
        </h1>
        <p className="type-body mt-4 text-secondary">
          Resume Analyzer helps developers and job seekers benchmark their resume against real role
          expectations, uncover high-impact skill gaps, and follow a focused learning plan without
          fluff.
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {PILLARS.map(({ icon: Icon, title, description }) => (
          <Card key={title}>
            <span className="inline-flex size-10 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <h2 className="type-section-title mt-4 text-primary">{title}</h2>
            <p className="type-body-sm mt-2 text-secondary">{description}</p>
          </Card>
        ))}
      </div>

      <Card variant="raised" className="mt-12 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="type-section-title text-primary">Ready to analyze your resume?</h2>
          <p className="type-body-sm mt-1 text-secondary">
            Upload a PDF or DOCX and get your skill-gap breakdown in under a minute.
          </p>
        </div>
        <Button href="/analyses/new" variant="primary" size="md">
          Analyze Resume
          <ArrowRight className="size-4" aria-hidden="true" />
        </Button>
      </Card>
    </section>
  );
}

import { HelpCircle, LifeBuoy, Shield, UploadCloud } from "lucide-react";
import { Badge, Button, Card } from "../../components/ui/index.ts";

const HELP_TOPICS = [
  {
    icon: UploadCloud,
    title: "Resume upload issues",
    description:
      "Only PDF and DOCX files are supported (up to 10 MB). Ensure the file is not password-protected or corrupted.",
  },
  {
    icon: Shield,
    title: "Login & security checks",
    description:
      "If Turnstile fails to verify, refresh the page or disable aggressive content blockers that interrupt Cloudflare scripts.",
  },
  {
    icon: HelpCircle,
    title: "Analysis taking longer than expected",
    description:
      "The first request after idle time may take 30–50 seconds while the free-tier API server wakes up. Wait briefly and retry.",
  },
  {
    icon: LifeBuoy,
    title: "Managing or deleting data",
    description:
      "You can delete individual saved resumes from New Analysis, or permanently delete your entire account under Settings.",
  },
] as const;

export function SupportPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
      <div className="max-w-2xl">
        <Badge tone="info">Support Center</Badge>
        <h1 className="type-page-title mt-4 text-primary sm:text-4xl">How can we help?</h1>
        <p className="type-body mt-3 text-secondary">
          Quick answers to common questions about uploading resumes, running AI analyses, and
          managing your account.
        </p>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {HELP_TOPICS.map(({ icon: Icon, title, description }) => (
          <Card key={title}>
            <span className="inline-flex size-10 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <h2 className="type-section-title mt-4 text-primary">{title}</h2>
            <p className="type-body-sm mt-2 text-secondary">{description}</p>
          </Card>
        ))}
      </div>

      <Card variant="raised" className="mt-10 text-center">
        <h2 className="type-section-title text-primary">Still stuck?</h2>
        <p className="type-body-sm mt-1 text-secondary">
          Send us a message with a brief description of the issue and we will help you resolve it.
        </p>
        <Button href="/contact" variant="primary" className="mt-4">
          Contact Support
        </Button>
      </Card>
    </section>
  );
}

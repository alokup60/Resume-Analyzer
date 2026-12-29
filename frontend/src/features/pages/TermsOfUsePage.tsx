import { Badge } from "../../components/ui/index.ts";

export function TermsOfUsePage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
      <Badge tone="info">Legal</Badge>
      <h1 className="type-page-title mt-4 text-primary sm:text-4xl">Terms of Use</h1>
      <p className="type-caption mt-2 text-muted">Last updated: December 2026</p>

      <div className="type-body-sm mt-8 space-y-6 text-secondary">
        <section>
          <h2 className="type-section-title text-primary">1. Acceptable use</h2>
          <p className="mt-2">
            Resume Analyzer is provided to help you evaluate your own career documents and plan
            learning goals. You agree not to upload malicious files or attempt to abuse API rate
            limits.
          </p>
        </section>

        <section>
          <h2 className="type-section-title text-primary">2. AI-generated guidance</h2>
          <p className="mt-2">
            Scores, skill-gap summaries, and learning roadmaps are AI-assisted recommendations and
            should be used as guidance rather than guaranteed hiring outcomes.
          </p>
        </section>

        <section>
          <h2 className="type-section-title text-primary">3. Account responsibility</h2>
          <p className="mt-2">
            You are responsible for keeping your credentials secure and for any activity under your
            account. You may delete your account at any time in Settings.
          </p>
        </section>

        <section>
          <h2 className="type-section-title text-primary">4. Service availability</h2>
          <p className="mt-2">
            Features and availability may change over time as the platform evolves. We strive to
            keep the service reliable and secure.
          </p>
        </section>
      </div>
    </article>
  );
}

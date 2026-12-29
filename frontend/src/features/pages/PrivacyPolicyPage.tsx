import { Badge } from "../../components/ui/index.ts";

export function PrivacyPolicyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
      <Badge tone="info">Legal</Badge>
      <h1 className="type-page-title mt-4 text-primary sm:text-4xl">Privacy Policy</h1>
      <p className="type-caption mt-2 text-muted">Last updated: December 2026</p>

      <div className="type-body-sm mt-8 space-y-6 text-secondary">
        <section>
          <h2 className="type-section-title text-primary">1. Information we collect</h2>
          <p className="mt-2">
            We collect your name, email address, authentication provider (Email or Google),
            uploaded resume files (PDF/DOCX), and the analysis results and roadmaps generated for
            your account.
          </p>
        </section>

        <section>
          <h2 className="type-section-title text-primary">2. How we store your data</h2>
          <p className="mt-2">
            Account metadata and analyses are stored in MongoDB Atlas. Uploaded resume files are
            stored securely in Cloudflare R2 and accessed only via short-lived pre-signed URLs.
          </p>
        </section>

        <section>
          <h2 className="type-section-title text-primary">3. AI processing</h2>
          <p className="mt-2">
            Extracted resume text is processed with Google Gemini to produce skill-gap analyses and
            learning roadmap recommendations. We do not sell your resume data to third parties.
          </p>
        </section>

        <section>
          <h2 className="type-section-title text-primary">4. Cookies &amp; security</h2>
          <p className="mt-2">
            We use HttpOnly session cookies for authentication and Cloudflare Turnstile to protect
            login and registration forms from automated abuse.
          </p>
        </section>

        <section>
          <h2 className="type-section-title text-primary">5. Deleting your data</h2>
          <p className="mt-2">
            You may delete individual resumes at any time from New Analysis or permanently delete
            your entire account (including R2 files, analyses, and roadmaps) from Settings.
          </p>
        </section>
      </div>
    </article>
  );
}

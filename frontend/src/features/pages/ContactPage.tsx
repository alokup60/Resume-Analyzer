import { useState, type FormEvent } from "react";
import { CheckCircle2, Mail, MessageSquare } from "lucide-react";
import { Input } from "../../components/forms/index.ts";
import { Badge, Button, Card } from "../../components/ui/index.ts";

export function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20">
      <div className="max-w-2xl">
        <Badge tone="info">Contact</Badge>
        <h1 className="type-page-title mt-4 text-primary sm:text-4xl">Get in touch</h1>
        <p className="type-body mt-3 text-secondary">
          Questions about Resume Analyzer, feedback, or bug reports? Send a message below.
        </p>
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-[1fr_280px]">
        <Card>
          {submitted ? (
            <div className="flex flex-col items-center py-8 text-center">
              <CheckCircle2 className="size-10 text-status-success" aria-hidden="true" />
              <h2 className="type-section-title mt-4 text-primary">Message received</h2>
              <p className="type-body-sm mt-2 max-w-sm text-secondary">
                Thanks, {name}. We will get back to you at {email}.
              </p>
              <Button
                variant="secondary"
                className="mt-6"
                onClick={() => {
                  setName("");
                  setEmail("");
                  setMessage("");
                  setSubmitted(false);
                }}
              >
                Send another message
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                id="contact-name"
                type="text"
                label="Full name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
              />

              <Input
                id="contact-email"
                type="email"
                label="Email address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />

              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="type-eyebrow block text-secondary">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we help?"
                  className="type-body-sm w-full rounded-xl border border-border-subtle bg-surface px-3.5 py-2.5 text-primary placeholder:text-muted focus:border-(--focus-indicator) focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                />
              </div>

              <Button type="submit" variant="primary">
                Send message
              </Button>
            </form>
          )}
        </Card>

        <aside className="space-y-4">
          <Card className="p-5">
            <Mail className="size-5 text-brand-primary" aria-hidden="true" />
            <h2 className="type-card-title mt-3 text-primary">Direct email</h2>
            <p className="type-caption mt-1 text-secondary">
              Reach out anytime for technical questions or collaboration.
            </p>
            <a
              href="mailto:alokrajsngh@gmail.com"
              className="type-caption mt-2 inline-block !font-semibold text-link hover:underline"
            >
              alokrajsngh@gmail.com
            </a>
          </Card>

          <Card className="p-5">
            <MessageSquare className="size-5 text-brand-primary" aria-hidden="true" />
            <h2 className="type-card-title mt-3 text-primary">Need quick help?</h2>
            <p className="type-caption mt-1 text-secondary">
              Check common troubleshooting steps on our Support page.
            </p>
            <a
              href="/support"
              className="type-caption mt-2 inline-block !font-semibold text-link hover:underline"
            >
              Visit Support →
            </a>
          </Card>
        </aside>
      </div>
    </section>
  );
}

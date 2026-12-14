import { useState } from "react";
import { ChevronDown, HelpCircle, Sparkles } from "lucide-react";

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const DEFAULT_FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: "role-matching",
    question: "How does Resume Analyzer match my resume to a target role?",
    answer:
      "Resume Analyzer parses your uploaded resume, compares concrete project and work bullets against your chosen target role, and shows matched skills alongside missing requirements backed by direct evidence.",
  },
  {
    id: "different-from-builders",
    question: "What makes Resume Analyzer different from a generic resume builder?",
    answer:
      "Instead of giving an opaque score or rewriting experience with generic buzzwords, Resume Analyzer ties every skill assessment to real evidence in your resume and converts gaps into a structured learning plan.",
  },
  {
    id: "skill-gaps-roadmaps",
    question: "How do skill-gap reports and learning roadmaps work?",
    answer:
      "Each analysis groups competencies into verified strengths and prioritized skill gaps for your target role. You can generate a personalized roadmap from those gaps and track your learning progress manually.",
  },
  {
    id: "formats-ats",
    question: "What resume formats and ATS readiness checks are supported?",
    answer:
      "Upload standard text-searchable resumes to review section structure, role-relevant keyword coverage, and clear evidence presentation so your resume works well for both Applicant Tracking Systems and hiring engineers.",
  },
  {
    id: "analysis-time",
    question: "How long does a full resume analysis take?",
    answer:
      "Once you upload a resume and confirm your target role, analysis typically completes within minutes—with clear status indicators while your report is pending or ready.",
  },
  {
    id: "api-keys-self-host",
    question: "Can I self-host Resume Analyzer or use my own AI API keys?",
    answer:
      "Yes. On the Free plan you can run the MERN + TypeScript stack locally and configure your own server-side AI API key in backend environment settings without exposing any secrets to the browser.",
  },
  {
    id: "data-privacy",
    question: "Is my uploaded resume and career data kept private?",
    answer:
      "Yes. Uploaded resumes and analysis snapshots stay scoped to your account, authentication uses short-lived tokens with Argon2id password hashing, and sensitive keys remain strictly server-side.",
  },
  {
    id: "students-career-changers",
    question: "Is Resume Analyzer useful for students and career switchers?",
    answer:
      "Yes. Students, internship applicants, and engineers moving into new specializations can benchmark their current projects against target-role expectations and focus study time on the highest-impact gaps.",
  },
];

/**
 * Landing page FAQ section with accessible expandable question cards.
 */
export function FaqSection({ items = DEFAULT_FAQ_ITEMS }: { items?: readonly FaqItem[] }) {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section id="faq" aria-labelledby="faq-section-heading" className="px-4 py-14 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-status-info-border bg-status-info-bg px-3.5 py-1 text-xs font-medium text-status-info-text">
            <HelpCircle className="size-3.5" aria-hidden="true" />
            FAQ
          </span>

          <h2
            id="faq-section-heading"
            className="mt-4 font-display text-3xl font-bold tracking-tight text-brand-primary sm:text-4xl dark:text-link"
          >
            Questions &amp; Answers
          </h2>

          <p className="mx-auto mt-3 max-w-lg text-base text-secondary">
            Quick answers to help you get started with Resume Analyzer
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-3xl space-y-3">
          {items.map((item) => {
            const isOpen = openId === item.id;
            const buttonId = `faq-trigger-${item.id}`;
            const panelId = `faq-panel-${item.id}`;

            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-xl border border-border-subtle bg-surface shadow-xs transition-colors hover:border-border-control"
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="flex items-center gap-3">
                      <Sparkles
                        className="size-4 shrink-0 text-brand-primary dark:text-link"
                        aria-hidden="true"
                      />
                      <span className="text-sm font-semibold text-primary sm:text-base">
                        {item.question}
                      </span>
                    </span>

                    <ChevronDown
                      aria-hidden="true"
                      className={
                        isOpen
                          ? "size-4 shrink-0 rotate-180 text-secondary transition-transform"
                          : "size-4 shrink-0 text-secondary transition-transform"
                      }
                    />
                  </button>
                </h3>

                {isOpen ? (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="border-t border-border-subtle px-5 py-4 text-sm leading-relaxed text-secondary"
                  >
                    {item.answer}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

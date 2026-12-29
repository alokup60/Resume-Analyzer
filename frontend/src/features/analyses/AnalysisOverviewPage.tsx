import { useState } from "react";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Download,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { resumesApi } from "../resumes/resumesApi.ts";
import type { EvaluatedSkillItem } from "./analysesApi.ts";
import { LearningRoadmapTab } from "./LearningRoadmapTab.tsx";
import { SkillsGapTab } from "./SkillsGapTab.tsx";

export interface AnalysisOverviewRecord {
  id: string;
  resumeId?: string;
  fileName: string;
  fileType: "PDF" | "DOC";
  targetRole: string;
  created: string;
  status: "Completed" | "Processing" | "Failed";
  score: number | null;
  summary?: string;
  strengths?: string[];
  improvements?: string[];
  skills?: EvaluatedSkillItem[];
}

interface AnalysisOverviewPageProps {
  record: AnalysisOverviewRecord;
  onBack: () => void;
}

type OverviewTab = "overview" | "skills" | "roadmap";

export function AnalysisOverviewPage({ record, onBack }: AnalysisOverviewPageProps) {
  const [activeTab, setActiveTab] = useState<OverviewTab>("overview");
  const score = record.score ?? 78;
  const circumference = 2 * Math.PI * 42;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <button
            type="button"
            onClick={onBack}
            className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-(--text-link) uppercase hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Analysis history / {record.status} analysis</span>
          </button>
          <h1 className="font-display text-2xl font-bold tracking-tight text-primary sm:text-3xl">
            Analysis overview
          </h1>
          <p className="mt-1 text-sm text-secondary">
            A focused view of your resume assessment and next steps.
          </p>
        </div>

        <div className="flex flex-col items-end gap-1.5">
          <span className="inline-flex rounded-full border border-(--status-success-border)/30 bg-(--status-success-bg) px-3 py-1 text-xs font-semibold tracking-wide text-(--status-success-text) uppercase">
            {record.status}
          </span>
          <span className="text-xs text-muted">Last analyzed · {record.created}</span>
        </div>
      </div>

      {/* File & Assessment Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border-subtle bg-surface px-5 py-3.5">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand-primary/10 text-xs font-bold text-brand-primary">
            {record.fileType}
          </span>
          <div>
            <p className="text-sm font-semibold text-primary">{record.fileName}</p>
            <p className="text-xs text-secondary">Target role: {record.targetRole}</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {record.resumeId && (
            <button
              type="button"
              onClick={() => {
                if (!record.resumeId) return;
                void resumesApi.getDownloadUrl(record.resumeId).then(({ url }) => {
                  window.open(url, "_blank", "noopener,noreferrer");
                });
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-border-control bg-surface px-3.5 py-2 text-xs font-semibold text-primary transition-colors hover:bg-surface-raised"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Preview / Download</span>
            </button>
          )}
          <div className="border-l border-border-subtle pl-4">
            <p className="text-[11px] font-medium text-muted">Assessment ID</p>
            <p className="text-xs font-semibold text-primary">ANL-2026-1208-0{record.id}</p>
          </div>
        </div>
      </div>

      {/* Sub-tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-2">
        <div className="flex items-center gap-6">
          {(
            [
              { id: "overview", label: "Overview" },
              { id: "skills", label: "Skills" },
              { id: "roadmap", label: "Learning roadmap" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`border-b-2 pb-2 text-sm font-semibold transition-colors ${
                activeTab === tab.id
                  ? "border-brand-primary text-primary"
                  : "border-transparent text-secondary hover:text-primary"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <span className="rounded-full border border-(--status-warning-border)/30 bg-(--status-warning-bg) px-3 py-0.5 text-[11px] font-semibold tracking-wide text-(--status-warning-text)">
          ESTIMATED ASSESSMENT
        </span>
      </div>

      {activeTab === "overview" ? (
        <>
          {/* Top 2-Column Grid */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[320px_1fr]">
            {/* Score Card */}
            <section className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-surface p-6">
              <div>
                <p className="text-[11px] font-semibold tracking-wide text-muted uppercase">
                  Resume alignment
                </p>
                <p className="mt-1 text-sm font-semibold text-primary">Estimated score</p>
              </div>

              <div className="my-5 flex items-center gap-5">
                <div className="relative flex h-24 w-24 shrink-0 items-center justify-center">
                  <svg className="h-24 w-24 -rotate-90" viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r="42"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="8"
                      className="text-border-subtle"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="42"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="8"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={strokeDashoffset}
                      className="text-brand-primary"
                    />
                  </svg>
                  <div className="absolute text-center">
                    <span className="font-display text-2xl font-bold text-primary">{score}</span>
                    <span className="block text-[10px] text-muted">/ 100</span>
                  </div>
                </div>

                <div>
                  <p className="text-sm font-bold text-primary">Good alignment</p>
                  <p className="text-xs text-secondary">with the selected role</p>
                  <span className="mt-2 inline-flex rounded-full border border-(--status-warning-border)/30 bg-(--status-warning-bg) px-2.5 py-0.5 text-[10px] font-semibold text-(--status-warning-text)">
                    REVIEW NEEDED
                  </span>
                </div>
              </div>

              <p className="border-t border-border-subtle pt-3 text-[11px] text-muted">
                AI-generated estimate · Not an official ATS score
              </p>
            </section>

            {/* Understanding this estimate */}
            <section className="rounded-2xl border border-border-subtle bg-surface p-6">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-primary/10 text-brand-primary">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                </span>
                <h2 className="font-display text-lg font-bold text-primary">
                  Understanding this estimate
                </h2>
              </div>
              <p className="mt-2 text-xs text-secondary">
                Your score is an AI-generated estimate based on the resume and target role.
              </p>

              <div className="mt-4 rounded-xl border border-border-subtle bg-canvas p-4">
                <p className="text-xs font-semibold text-primary">Detailed score breakdown</p>
                <p className="mt-1 text-xs text-secondary">
                  Category-level dimensions and weights are still being finalized. This view
                  intentionally avoids presenting unapproved scoring categories or percentages.
                </p>
                <span className="mt-3 inline-flex rounded-full border border-border-subtle bg-surface px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-muted">
                  SCORING MODEL
                </span>
              </div>
            </section>
          </div>

          {/* AI-generated summary */}
          <section className="rounded-2xl border border-border-subtle bg-surface p-6">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-primary/10 text-brand-primary">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              </span>
              <h2 className="font-display text-lg font-bold text-primary">AI-generated summary</h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-secondary">
              {record.summary ? (
                record.summary
              ) : (
                <>
                  This illustrative assessment shows relevant experience and a clear foundation for{" "}
                  <span className="font-semibold text-primary">{record.targetRole}</span>. The
                  resume could communicate impact more clearly by connecting project work to
                  measurable outcomes and making technical contributions easier to scan.
                </>
              )}
            </p>
          </section>

          {/* Strengths & Areas to strengthen */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <section className="rounded-2xl border border-border-subtle bg-surface p-6">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-(--status-success-bg) text-(--status-success)">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                </span>
                <h2 className="font-display text-base font-bold text-primary">
                  Strengths identified
                </h2>
              </div>
              <p className="mt-1 text-xs text-muted">
                Illustrative examples from this sample assessment
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-secondary">
                {(record.strengths && record.strengths.length > 0
                  ? record.strengths
                  : [
                      "Relevant frontend project experience",
                      "Responsive interface development",
                      "Experience with modern JavaScript tooling",
                    ]
                ).map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-(--status-success)"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl border border-border-subtle bg-surface p-6">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-(--status-warning-bg) text-(--status-warning)">
                  <TrendingUp className="h-4 w-4" aria-hidden="true" />
                </span>
                <h2 className="font-display text-base font-bold text-primary">
                  Areas to strengthen
                </h2>
              </div>
              <p className="mt-1 text-xs text-muted">
                {record.improvements && record.improvements.length > 0
                  ? "Suggested focus areas from this assessment"
                  : "Illustrative examples from this sample assessment"}
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-secondary">
                {(record.improvements && record.improvements.length > 0
                  ? record.improvements
                  : [
                      "Add measurable outcomes to project descriptions",
                      "Make TypeScript experience easier to identify",
                      "Clarify testing and accessibility contributions",
                    ]
                ).map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-(--status-warning)" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Priority recommendations */}
          <section className="rounded-2xl border border-border-subtle bg-surface p-6">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-primary/10 text-brand-primary">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-display text-base font-bold text-primary">
                  Priority recommendations
                </h2>
                <p className="text-xs text-muted">
                  Suggested actions based on this illustrative assessment
                </p>
              </div>
            </div>

            <div className="mt-4 divide-y divide-border-subtle">
              {[
                {
                  level: "HIGH",
                  badge:
                    "border-(--status-error-border)/30 bg-(--status-error-bg) text-(--status-error-text)",
                  title: "Add measurable impact to project bullets",
                  desc: "Include clear outcomes, scale, or results where you can support them.",
                },
                {
                  level: "MEDIUM",
                  badge:
                    "border-(--status-warning-border)/30 bg-(--status-warning-bg) text-(--status-warning-text)",
                  title: "Surface TypeScript work more clearly",
                  desc: "Bring relevant TypeScript examples into the most visible project descriptions.",
                },
                {
                  level: "LOW",
                  badge:
                    "border-(--status-info-border)/30 bg-(--status-info-bg) text-(--status-info-text)",
                  title: "Review testing and accessibility details",
                  desc: "Add concrete examples only where they reflect work you have completed.",
                },
              ].map((item) => (
                <div key={item.title} className="flex items-center justify-between gap-4 py-3.5">
                  <div className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 inline-flex w-16 shrink-0 justify-center rounded-full border px-2 py-0.5 text-[10px] font-semibold ${item.badge}`}
                    >
                      {item.level}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-primary">{item.title}</p>
                      <p className="text-xs text-secondary">{item.desc}</p>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                </div>
              ))}
            </div>
          </section>
        </>
      ) : activeTab === "skills" ? (
        <SkillsGapTab skills={record.skills} onViewRoadmap={() => setActiveTab("roadmap")} />
      ) : (
        <LearningRoadmapTab targetRole={record.targetRole} />
      )}
    </div>
  );
}

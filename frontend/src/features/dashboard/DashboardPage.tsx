import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  FileText,
  Plus,
  RotateCcw,
} from "lucide-react";
import {
  DASHBOARD_NOTICES,
  RECENT_ANALYSES,
  ROADMAP_SUMMARY,
  SUMMARY_METRICS,
  type AnalysisStatus,
  type DashboardNotice,
  type RecentAnalysisItem,
  type RoadmapSummary,
  type SummaryMetric,
} from "./dashboardData.ts";

export interface DashboardPageProps {
  searchQuery?: string;
  isLoading?: boolean;
  error?: string | null;
  onRetry?: () => void;
  metrics?: readonly SummaryMetric[];
  recentAnalyses?: readonly RecentAnalysisItem[];
  roadmap?: RoadmapSummary;
  notices?: readonly DashboardNotice[];
  onNewAnalysis?: () => void;
  onViewHistory?: () => void;
  onContinueRoadmap?: () => void;
}

const METRIC_ICON_STYLES: Record<SummaryMetric["id"], string> = {
  total: "border-status-info-border bg-status-info-bg text-status-info-text",
  completed: "border-status-success-border bg-status-success-bg text-status-success-text",
  "in-progress": "border-status-warning-border bg-status-warning-bg text-status-warning-text",
};

const STATUS_BADGE_STYLES: Record<AnalysisStatus, string> = {
  Completed: "border-status-success-border bg-status-success-bg text-status-success-text",
  Processing: "border-status-warning-border bg-status-warning-bg text-status-warning-text",
  Pending: "border-status-pending-border bg-status-pending-bg text-status-pending-text",
};

const NOTICE_DOT_STYLES: Record<DashboardNotice["tone"], string> = {
  success: "bg-status-success",
  info: "bg-status-info",
  warning: "bg-status-warning",
};

function renderMetricIcon(id: SummaryMetric["id"]) {
  if (id === "completed") return <CheckCircle2 className="size-4" aria-hidden="true" />;
  if (id === "in-progress") return <Clock className="size-4" aria-hidden="true" />;
  return <FileText className="size-4" aria-hidden="true" />;
}

/**
 * Authenticated dashboard overview displaying summary metrics, recent analyses, roadmap progress, and notices.
 */
export function DashboardPage({
  searchQuery = "",
  isLoading = false,
  error = null,
  onRetry,
  metrics = SUMMARY_METRICS,
  recentAnalyses = RECENT_ANALYSES,
  roadmap = ROADMAP_SUMMARY,
  notices = DASHBOARD_NOTICES,
  onNewAnalysis,
  onViewHistory,
  onContinueRoadmap,
}: DashboardPageProps) {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const visibleAnalyses = (
    normalizedQuery
      ? recentAnalyses.filter(
          (item) =>
            item.targetRole.toLowerCase().includes(normalizedQuery) ||
            item.resumeFile.toLowerCase().includes(normalizedQuery) ||
            item.status.toLowerCase().includes(normalizedQuery),
        )
      : recentAnalyses
  ).slice(0, 5);

  const visibleNotices = notices.slice(0, 3);
  const totalCount =
    metrics.find((metric) => metric.id === "total")?.value ?? recentAnalyses.length;

  return (
    <div className="space-y-8">
      {/* Page header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-primary sm:text-3xl">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-secondary">Your career progress, all in one place.</p>
        </div>

        <button
          type="button"
          onClick={onNewAnalysis}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-95 dark:bg-brand-accent dark:text-ink"
        >
          <Plus className="size-4" aria-hidden="true" />
          <span>New resume analysis</span>
        </button>
      </div>

      {error && (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-status-error-border bg-status-error-bg px-5 py-3.5 text-sm text-status-error-text"
        >
          <div className="flex items-center gap-2.5">
            <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </div>
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex items-center gap-1.5 rounded-lg border border-status-error-border bg-surface px-3 py-1 text-xs font-semibold text-primary transition-colors hover:bg-surface-raised"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              <span>Retry</span>
            </button>
          )}
        </div>
      )}

      {/* Summary metrics */}
      <section aria-labelledby="at-a-glance-heading">
        <h2
          id="at-a-glance-heading"
          className="text-xs font-semibold tracking-wider text-muted uppercase"
        >
          At a glance
        </h2>

        <div className="mt-3 grid gap-4 sm:grid-cols-3">
          {metrics.map((metric) => (
            <article
              key={metric.id}
              className="rounded-2xl border border-border-subtle bg-surface p-5 shadow-xs"
            >
              <div className="flex items-start gap-4">
                <div className="flex flex-col items-start gap-2.5">
                  <span
                    className={`inline-flex size-10 items-center justify-center rounded-xl border ${METRIC_ICON_STYLES[metric.id]}`}
                  >
                    {renderMetricIcon(metric.id)}
                  </span>
                  <span className="font-display text-2xl font-bold text-primary">
                    {metric.value}
                  </span>
                </div>

                <div className="min-w-0 pt-1">
                  <p className="text-sm font-medium text-secondary">{metric.label}</p>
                  <p className="mt-5 text-xs text-muted">{metric.caption}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Main two-column dashboard content */}
      <div className="grid items-start gap-6 lg:grid-cols-12">
        {/* Recent analyses */}
        <section
          aria-labelledby="recent-analyses-heading"
          className="rounded-2xl border border-border-subtle bg-surface p-6 shadow-xs lg:col-span-8"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2
                id="recent-analyses-heading"
                className="font-display text-lg font-bold text-primary"
              >
                Recent analyses
              </h2>
              <p className="mt-0.5 text-xs text-secondary">Your five latest resume assessments.</p>
            </div>

            <button
              type="button"
              onClick={onViewHistory}
              className="inline-flex items-center gap-1.5 rounded-lg px-1 py-1 text-sm font-semibold text-link transition-opacity hover:opacity-85"
            >
              <span>View history</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </div>

          {isLoading ? (
            <div role="status" className="mt-6 space-y-3">
              {[1, 2, 3].map((row) => (
                <div
                  key={row}
                  className="h-12 animate-pulse rounded-xl border border-border-subtle bg-canvas"
                />
              ))}
              <span className="sr-only">Loading recent analyses...</span>
            </div>
          ) : visibleAnalyses.length === 0 ? (
            <div className="mt-6 rounded-xl border border-border-subtle bg-canvas p-6 text-center">
              <p className="text-sm font-medium text-primary">
                {normalizedQuery
                  ? `No analyses match "${searchQuery}".`
                  : "No resume analyses yet."}
              </p>
              <p className="mt-1 text-xs text-secondary">
                {normalizedQuery
                  ? "Try a different target role, resume filename, or status."
                  : "Upload a resume and choose a target role to generate your first skill-gap assessment."}
              </p>
            </div>
          ) : (
            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[540px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-border-subtle text-[11px] font-semibold tracking-wider text-muted uppercase">
                    <th scope="col" className="pb-3 pr-4">
                      Target role
                    </th>
                    <th scope="col" className="pb-3 pr-4">
                      Resume
                    </th>
                    <th scope="col" className="pb-3 pr-4">
                      Date
                    </th>
                    <th scope="col" className="pb-3 text-right">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-subtle">
                  {visibleAnalyses.map((item) => (
                    <tr key={item.id}>
                      <td className="py-3.5 pr-4">
                        <p className="text-sm font-semibold text-primary">{item.targetRole}</p>
                        <p className="text-xs text-muted">{item.subtitle}</p>
                      </td>
                      <td className="py-3.5 pr-4 text-sm text-secondary">{item.resumeFile}</td>
                      <td className="py-3.5 pr-4 text-sm text-secondary">{item.date}</td>
                      <td className="py-3.5 text-right">
                        <span
                          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${STATUS_BADGE_STYLES[item.status]}`}
                        >
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <p className="mt-4 text-xs text-muted">
            Showing {visibleAnalyses.length} of {totalCount} analyses
          </p>
        </section>

        {/* Right column: roadmap progress + updates */}
        <div className="space-y-6 lg:col-span-4">
          <section
            aria-labelledby="your-roadmap-heading"
            className="rounded-2xl border border-border-subtle bg-surface p-6 shadow-xs"
          >
            <h2 id="your-roadmap-heading" className="font-display text-lg font-bold text-primary">
              Your roadmap
            </h2>
            <p className="mt-0.5 text-xs text-secondary">Pick up where you left off.</p>

            <div className="mt-4 rounded-xl border border-border-subtle bg-canvas p-4">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-primary font-display text-sm font-bold text-white dark:bg-brand-accent dark:text-ink"
                >
                  {roadmap.roleCode}
                </span>
                <div>
                  <p className="text-sm font-bold text-primary">{roadmap.roleTitle}</p>
                  <p className="text-xs text-muted">{roadmap.subtitle}</p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between text-xs">
                <span className="text-secondary">
                  {roadmap.completedTopics} of {roadmap.totalTopics} topics completed
                </span>
                <span className="font-semibold text-primary">{roadmap.progressPercent}%</span>
              </div>

              <div
                role="progressbar"
                aria-label={`${roadmap.roleTitle} roadmap progress`}
                aria-valuenow={roadmap.progressPercent}
                aria-valuemin={0}
                aria-valuemax={100}
                className="mt-2 h-2 w-full overflow-hidden rounded-full bg-border-subtle"
              >
                <div
                  className="h-full rounded-full bg-brand-primary dark:bg-brand-accent"
                  style={{ width: `${roadmap.progressPercent}%` }}
                />
              </div>

              <div className="mt-4 border-t border-border-subtle pt-3">
                <p className="text-[11px] font-medium text-muted">Next up</p>
                <p className="mt-0.5 text-xs font-semibold text-primary">{roadmap.nextTopic}</p>

                <button
                  type="button"
                  onClick={onContinueRoadmap}
                  className="mt-3 inline-flex items-center gap-1.5 rounded text-xs font-semibold text-link transition-opacity hover:opacity-85"
                >
                  <span>Continue roadmap</span>
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </section>

          <section
            aria-labelledby="dashboard-updates-heading"
            className="rounded-2xl border border-border-subtle bg-surface p-6 shadow-xs"
          >
            <h2
              id="dashboard-updates-heading"
              className="font-display text-lg font-bold text-primary"
            >
              Updates
            </h2>
            <p className="mt-0.5 text-xs text-secondary">A few things to know.</p>

            <ul className="mt-4 divide-y divide-border-subtle">
              {visibleNotices.map((notice) => (
                <li key={notice.id} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
                  <span
                    aria-hidden="true"
                    className={`mt-1.5 size-2 shrink-0 rounded-full ${NOTICE_DOT_STYLES[notice.tone]}`}
                  />
                  <div>
                    <p className="text-sm font-semibold text-primary">{notice.title}</p>
                    <p className="mt-0.5 text-xs text-secondary">{notice.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <p className="text-xs text-muted">
        AI-generated insights are estimates and should be reviewed against your own experience.
      </p>
    </div>
  );
}

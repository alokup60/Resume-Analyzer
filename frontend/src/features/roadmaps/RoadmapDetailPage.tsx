import { useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock,
  Compass,
  RotateCcw,
} from "lucide-react";
import type { RoadmapDTO, TopicStatus } from "./roadmapsApi.ts";
import { RoleResourcesCard } from "./RoleResourcesCard.tsx";

export interface RoadmapDetailPageProps {
  roadmap?: RoadmapDTO | null;
  isLoading?: boolean;
  error?: string | null;
  onRetry?: () => void;
  onUpdateTopicStatus?: (roadmapId: string, topicId: number, status: TopicStatus) => Promise<void>;
  onUpdateSettings?: (
    roadmapId: string,
    input: { duration?: string; weeklyPace?: string; resetToBaseline?: boolean },
  ) => Promise<void>;
  onBackToDashboard: () => void;
}

const FALLBACK_ROADMAP: RoadmapDTO = {
  id: "sample-roadmap",
  analysisId: null,
  targetRole: "React Developer",
  duration: "8 weeks",
  weeklyPace: "5 hours / week",
  completedCount: 2,
  totalCount: 6,
  progressPercent: 33,
  nextTopicTitle: "Accessible forms and WCAG 2.2 AA flows",
  topics: [
    {
      id: 1,
      title: "React fundamentals and component thinking",
      stage: "Stage 1 · React foundations",
      description: "Build reusable UI with clean props, state boundaries, and composition.",
      status: "COMPLETED",
      outcomes: ["Compose reusable components", "Design clean prop interfaces"],
      resources: [{ type: "FREE", label: "Official React Documentation" }],
    },
    {
      id: 2,
      title: "TypeScript patterns for React hooks",
      stage: "Stage 1 · React foundations",
      description: "Type custom hooks, discriminated unions, and async API responses safely.",
      status: "COMPLETED",
      outcomes: ["Author strictly typed custom hooks"],
      resources: [{ type: "FREE", label: "React TypeScript Cheatsheet" }],
    },
    {
      id: 3,
      title: "Accessible forms and WCAG 2.2 AA flows",
      stage: "Stage 2 · UI quality",
      description: "Implement semantic labels, live regions, keyboard focus, and contrast.",
      status: "IN PROGRESS",
      outcomes: ["Wire accessible error alerts"],
      resources: [{ type: "FREE", label: "WAI-ARIA Authoring Practices Guide" }],
    },
    {
      id: 4,
      title: "State management with Redux Toolkit",
      stage: "Stage 2 · Application state",
      description: "Organize feature slices and server-state synchronization patterns.",
      status: "NOT STARTED",
      outcomes: ["Structure domain slices"],
      resources: [{ type: "FREE", label: "Redux Toolkit Essentials" }],
    },
  ],
};

const TOPIC_STATUS_OPTIONS: readonly TopicStatus[] = ["NOT STARTED", "IN PROGRESS", "COMPLETED"];

const STATUS_PILL_STYLE: Record<TopicStatus, string> = {
  COMPLETED: "border-status-success-border bg-status-success-bg text-status-success-text",
  "IN PROGRESS": "border-status-info-border bg-status-info-bg text-status-info-text",
  "NOT STARTED": "border-border-subtle bg-surface-raised text-secondary",
};

/**
 * Interactive learning roadmap tracker backed by persisted user progress and baseline reset.
 */
export function RoadmapDetailPage({
  roadmap: externalRoadmap,
  isLoading = false,
  error = null,
  onRetry,
  onUpdateTopicStatus,
  onUpdateSettings,
  onBackToDashboard,
}: RoadmapDetailPageProps) {
  const [localRoadmap, setLocalRoadmap] = useState<RoadmapDTO>(FALLBACK_ROADMAP);
  const [busyTopicId, setBusyTopicId] = useState<number | null>(null);
  const [isResetting, setIsResetting] = useState(false);

  const roadmap = externalRoadmap ?? localRoadmap;

  const handleStatusChange = async (topicId: number, status: TopicStatus) => {
    if (onUpdateTopicStatus && externalRoadmap) {
      setBusyTopicId(topicId);
      try {
        await onUpdateTopicStatus(externalRoadmap.id, topicId, status);
      } finally {
        setBusyTopicId(null);
      }
      return;
    }

    setLocalRoadmap((prev) => {
      const nextTopics = prev.topics.map((t) => (t.id === topicId ? { ...t, status } : t));
      const completedCount = nextTopics.filter((t) => t.status === "COMPLETED").length;
      const progressPercent = Math.round((completedCount / Math.max(1, nextTopics.length)) * 100);
      return {
        ...prev,
        topics: nextTopics,
        completedCount,
        progressPercent,
      };
    });
  };

  const handleResetBaseline = async () => {
    if (onUpdateSettings && externalRoadmap) {
      setIsResetting(true);
      try {
        await onUpdateSettings(externalRoadmap.id, { resetToBaseline: true });
      } finally {
        setIsResetting(false);
      }
      return;
    }
    setLocalRoadmap(FALLBACK_ROADMAP);
  };

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-status-success-border bg-status-success-bg px-3 py-1 text-xs font-semibold text-status-success-text">
            <Compass className="size-3.5" aria-hidden="true" />
            Learning Roadmap
          </span>
          <h1 className="mt-3 font-display text-2xl font-bold tracking-tight text-primary sm:text-3xl">
            {roadmap.targetRole} Roadmap
          </h1>
          <p className="mt-1 text-sm text-secondary">
            Track topic completion, adjust your pace, and focus on closing skill gaps.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            disabled={isResetting}
            onClick={() => {
              void handleResetBaseline();
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-border-control bg-surface px-3.5 py-2 text-xs font-semibold text-primary transition-colors hover:bg-surface-raised disabled:opacity-50"
          >
            <RotateCcw className="size-3.5" aria-hidden="true" />
            <span>{isResetting ? "Resetting..." : "Reset baseline"}</span>
          </button>
          <button
            type="button"
            onClick={onBackToDashboard}
            className="inline-flex items-center gap-1.5 rounded-xl border border-border-control bg-surface px-3.5 py-2 text-xs font-semibold text-primary transition-colors hover:bg-surface-raised"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            <span>Back to dashboard</span>
          </button>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-status-error-border bg-status-error-bg px-4 py-3 text-sm text-status-error-text"
        >
          <div className="flex items-center gap-2">
            <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </div>
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="rounded-lg border border-status-error-border bg-surface px-3 py-1 text-xs font-semibold text-primary"
            >
              Retry
            </button>
          )}
        </div>
      )}

      {/* Progress summary */}
      <section className="rounded-2xl border border-border-subtle bg-surface p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <div>
              <p className="text-xs font-semibold tracking-wider text-muted uppercase">
                Completion
              </p>
              <p className="mt-1 font-display text-2xl font-bold text-primary">
                {roadmap.completedCount} / {roadmap.totalCount} topics ({roadmap.progressPercent}%)
              </p>
            </div>
            <div className="hidden border-l border-border-subtle pl-6 sm:block">
              <p className="text-xs font-semibold tracking-wider text-muted uppercase">Schedule</p>
              <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-secondary">
                <Clock className="size-3.5 text-brand-primary" aria-hidden="true" />
                <span>
                  {roadmap.duration} · {roadmap.weeklyPace}
                </span>
              </p>
            </div>
          </div>

          <div className="text-left sm:text-right">
            <p className="text-xs font-semibold tracking-wider text-muted uppercase">
              Next milestone
            </p>
            <p className="mt-1 text-sm font-semibold text-primary">{roadmap.nextTopicTitle}</p>
          </div>
        </div>

        <div
          role="progressbar"
          aria-label={`${roadmap.targetRole} roadmap completion`}
          aria-valuenow={roadmap.progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-border-subtle"
        >
          <div
            className="h-full rounded-full bg-brand-primary transition-all dark:bg-brand-accent"
            style={{ width: `${roadmap.progressPercent}%` }}
          />
        </div>
      </section>

      {isLoading ? (
        <div
          role="status"
          className="rounded-2xl border border-border-subtle bg-surface p-6 text-sm text-secondary"
        >
          Loading roadmap topics...
        </div>
      ) : (
        <div className="space-y-4">
          {roadmap.topics.map((topic) => (
            <article
              key={topic.id}
              className="rounded-2xl border border-border-subtle bg-surface p-5 shadow-xs"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0 flex-1 space-y-1">
                  <p className="text-[11px] font-semibold tracking-wider text-muted uppercase">
                    {topic.stage}
                  </p>
                  <h2 className="flex items-center gap-2 font-display text-base font-bold text-primary">
                    {topic.status === "COMPLETED" && (
                      <CheckCircle2
                        className="size-4 shrink-0 text-status-success-text"
                        aria-hidden="true"
                      />
                    )}
                    <span>{topic.title}</span>
                  </h2>
                  <p className="text-sm text-secondary">{topic.description}</p>
                </div>

                <div className="flex items-center gap-2">
                  <label htmlFor={`topic-status-${topic.id}`} className="sr-only">
                    Status for {topic.title}
                  </label>
                  <select
                    id={`topic-status-${topic.id}`}
                    disabled={busyTopicId === topic.id}
                    value={topic.status}
                    onChange={(e) => {
                      void handleStatusChange(topic.id, e.target.value as TopicStatus);
                    }}
                    className={`rounded-xl border px-3 py-1.5 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-brand-primary/30 ${STATUS_PILL_STYLE[topic.status]}`}
                  >
                    {TOPIC_STATUS_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {topic.resources.length > 0 && (
                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border-subtle pt-3">
                  <BookOpen className="size-3.5 text-muted" aria-hidden="true" />
                  {topic.resources.map((res) => (
                    <span
                      key={res.label}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-canvas px-2.5 py-1 text-xs text-secondary"
                    >
                      <span
                        className={`rounded px-1 py-0.5 text-[10px] font-bold ${
                          res.type === "FREE"
                            ? "bg-status-success-bg text-status-success-text"
                            : "bg-status-warning-bg text-status-warning-text"
                        }`}
                      >
                        {res.type}
                      </span>
                      <span>{res.label}</span>
                    </span>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      )}

      <RoleResourcesCard targetRole={roadmap.targetRole} />
    </div>
  );
}

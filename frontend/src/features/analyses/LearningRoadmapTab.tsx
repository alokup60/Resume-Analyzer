import { useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  ChevronDown,
  Clock,
  RefreshCw,
  SlidersHorizontal,
  TrendingUp,
} from "lucide-react";
import { apiRequest } from "../../services/api/apiClient.ts";

interface RoleApiSkill {
  name: string;
  priority: "core" | "supporting";
  keywords: string[];
}

interface RoleApiResource {
  type: "docs" | "youtube" | "roadmap";
  label: string;
  url: string;
}

interface RoleApiItem {
  id: string;
  title: string;
  summary: string;
  skills: RoleApiSkill[];
  resources?: RoleApiResource[];
}

export interface LearningRoadmapTabProps {
  targetRole?: string;
}

type TopicStatus = "NOT STARTED" | "IN PROGRESS" | "COMPLETED";

interface RoadmapTopic {
  id: number;
  title: string;
  stage: string;
  description: string;
  status: TopicStatus;
  outcomes?: string[];
  resources?: { type: "FREE" | "PAID"; label: string }[];
}

const INITIAL_TOPICS: RoadmapTopic[] = [
  {
    id: 1,
    title: "React fundamentals and component thinking",
    stage: "Stage 1 · React foundations",
    description:
      "Start with the core mental model: components, props, JSX and composition.",
    status: "NOT STARTED",
    outcomes: [
      "Understand components and props",
      "Compose UI from reusable pieces",
      "Explain JSX and rendering basics",
    ],
    resources: [
      { type: "FREE", label: "Official React documentation" },
      { type: "PAID", label: "Structured course option" },
    ],
  },
  {
    id: 2,
    title: "JSX, rendering and event handling",
    stage: "Stage 1 · React foundations",
    description: "Handle user interactions cleanly with declarative event handlers.",
    status: "NOT STARTED",
  },
  {
    id: 3,
    title: "Props, state and component composition",
    stage: "Stage 1 · React foundations",
    description: "Manage local state and lift state up across sibling components.",
    status: "NOT STARTED",
  },
  {
    id: 4,
    title: "Lists, keys and conditional rendering",
    stage: "Stage 1 · React foundations",
    description: "Render dynamic collections safely with stable keys.",
    status: "NOT STARTED",
  },
];

const TOTAL_TOPICS_COUNT = 12;

export function LearningRoadmapTab({ targetRole }: LearningRoadmapTabProps = {}) {
  const [topics, setTopics] = useState<RoadmapTopic[]>(INITIAL_TOPICS);
  const [planVersion, setPlanVersion] = useState<"baseline" | "edits">(
    "baseline",
  );
  const [duration, setDuration] = useState("8 weeks");
  const [weeklyPace, setWeeklyPace] = useState("5 hours / week");

  useEffect(() => {
    if (!targetRole) return;
    let cancelled = false;
    apiRequest<{ roles: RoleApiItem[] }>(
      `/target-roles?q=${encodeURIComponent(targetRole)}`,
    )
      .then((res) => {
        if (cancelled) return;
        const normalized = targetRole.trim().toLowerCase();
        const role =
          res.roles.find((r) => r.title.toLowerCase() === normalized) ??
          res.roles[0];
        if (!role || role.skills.length === 0) return;

        const mapped: RoadmapTopic[] = role.skills.map((skill, idx) => ({
          id: idx + 1,
          title: skill.name,
          stage:
            skill.priority === "core"
              ? `Stage 1 · ${role.title} core foundations`
              : `Stage 2 · ${role.title} supporting skills`,
          description: `Build practical proficiency in ${skill.name} (${skill.keywords.slice(0, 4).join(", ")}).`,
          status: "NOT STARTED",
          outcomes: [
            `Understand core concepts of ${skill.name}`,
            `Apply ${skill.name} in a real-world ${role.title} project`,
          ],
          resources: (role.resources ?? []).map((r) => ({
            type: "FREE" as const,
            label: r.label,
          })),
        }));
        setTopics(mapped);
      })
      .catch(() => {
        // Keep fallback topics when offline
      });
    return () => {
      cancelled = true;
    };
  }, [targetRole]);

  const totalTopicsCount = topics.length || TOTAL_TOPICS_COUNT;

  const stats = useMemo(() => {
    const completed = topics.filter((t) => t.status === "COMPLETED").length;
    const inProgress = topics.filter((t) => t.status === "IN PROGRESS").length;
    const notStarted = Math.max(0, totalTopicsCount - completed - inProgress);
    const percent = Math.round((completed / totalTopicsCount) * 100);
    return { completed, inProgress, notStarted, percent };
  }, [topics, totalTopicsCount]);

  const nextTopic =
    topics.find((t) => t.status === "NOT STARTED") ?? topics[0];

  const handleStatusChange = (id: number, status: TopicStatus) => {
    setPlanVersion("edits");
    setTopics((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status } : t)),
    );
  };

  return (
    <div className="space-y-6">
      {/* Plan Version Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5 text-xs">
          <span className="font-semibold tracking-wide text-muted uppercase">
            Plan version
          </span>
          <button
            type="button"
            onClick={() => setPlanVersion("baseline")}
            className={`rounded-full border px-3 py-1 font-semibold transition-colors ${planVersion === "baseline"
                ? "border-(--status-warning-border)/40 bg-(--status-warning-bg) text-(--status-warning-text)"
                : "border-border-subtle bg-surface text-secondary"
              }`}
          >
            AI BASELINE
          </button>
          <button
            type="button"
            onClick={() => setPlanVersion("edits")}
            className={`rounded-full border px-3 py-1 font-semibold transition-colors ${planVersion === "edits"
                ? "border-brand-primary bg-brand-primary/10 text-brand-primary"
                : "border-border-subtle bg-surface text-secondary"
              }`}
          >
            YOUR EDITS
          </button>
          <span className="hidden text-muted sm:inline">
            Baseline preserved separately from your custom changes.
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPlanVersion("edits")}
            className="rounded-xl border border-border-control bg-surface px-3.5 py-2 text-xs font-semibold text-primary transition-colors hover:bg-surface-raised"
          >
            Customize plan
          </button>
          <button
            type="button"
            className="rounded-xl bg-brand-primary px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-deep"
          >
            Preview regeneration
          </button>
        </div>
      </div>

      {/* Progress Card */}
      <section className="rounded-2xl border border-border-subtle bg-surface p-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="text-[11px] font-semibold tracking-wide text-muted uppercase">
              Your roadmap progress
            </p>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="font-display text-3xl font-bold text-primary">
                {stats.percent}%
              </span>
              <span className="text-xs text-secondary">completed</span>
            </div>
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-canvas">
              <div
                className="h-full rounded-full bg-brand-primary transition-all"
                style={{ width: `${stats.percent}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-muted">
              Progress updates when you manually mark a topic In Progress or
              Completed.
            </p>
          </div>

          <div className="grid grid-cols-4 gap-6 border-t border-border-subtle pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
            <div>
              <p className="font-display text-xl font-bold text-primary">
                {totalTopicsCount}
              </p>
              <p className="text-xs text-muted">Total topics</p>
            </div>
            <div>
              <p className="font-display text-xl font-bold text-primary">
                {stats.completed}
              </p>
              <p className="text-xs text-muted">Completed</p>
            </div>
            <div>
              <p className="font-display text-xl font-bold text-primary">
                {stats.inProgress}
              </p>
              <p className="text-xs text-muted">In progress</p>
            </div>
            <div>
              <p className="font-display text-xl font-bold text-primary">
                {stats.notStarted}
              </p>
              <p className="text-xs text-muted">Not started</p>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-3 text-xs text-secondary">
          <div className="flex flex-wrap items-center gap-5">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-brand-primary" aria-hidden="true" />
              Duration <strong className="text-primary">{duration}</strong>
            </span>
            <span>
              Weekly pace <strong className="text-primary">{weeklyPace}</strong>
            </span>
          </div>
          <span className="text-muted">
            Illustrative settings · You can adjust both.
          </span>
        </div>
      </section>

      {/* Main 2-Column Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
        {/* Left: Learning Path */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-lg font-bold text-primary">
                Learning path
              </h2>
              <p className="text-xs text-secondary">
                {totalTopicsCount} topics · organized into learning stages
              </p>
            </div>
            <span className="rounded-full border border-border-subtle bg-surface px-3 py-1 text-[11px] font-semibold text-secondary">
              FIRST INCOMPLETE
            </span>
          </div>

          {/* Stage 1 Card */}
          <section className="space-y-4 rounded-2xl border border-border-subtle bg-surface p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-primary/10 text-brand-primary">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-sm font-bold text-primary">
                    {targetRole ? `Stage 1 · ${targetRole} foundations` : "Stage 1 · Core foundations"}
                  </h3>
                  <p className="text-xs text-muted">
                    {duration} · {totalTopicsCount} topics
                  </p>
                </div>
              </div>
              <span className="rounded-full border border-border-subtle bg-surface-raised px-2.5 py-0.5 text-[10px] font-semibold text-secondary">
                NOT STARTED
              </span>
            </div>

            <div className="space-y-3">
              {topics.map((topic) => (
                <div
                  key={topic.id}
                  className="rounded-xl border border-border-subtle bg-canvas p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border-subtle bg-surface text-xs font-semibold text-secondary">
                        {topic.id}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-primary">
                          {topic.title}
                        </p>
                        <p className="text-xs text-muted">
                          {topic.outcomes ? topic.description : topic.stage}
                        </p>
                      </div>
                    </div>

                    <select
                      aria-label={`Status for ${topic.title}`}
                      value={topic.status}
                      onChange={(e) =>
                        handleStatusChange(
                          topic.id,
                          e.target.value as TopicStatus,
                        )
                      }
                      className="rounded-full border border-border-subtle bg-surface px-3 py-1 text-[11px] font-semibold text-secondary focus:border-(--focus-indicator) focus:outline-none"
                    >
                      <option value="NOT STARTED">NOT STARTED</option>
                      <option value="IN PROGRESS">IN PROGRESS</option>
                      <option value="COMPLETED">COMPLETED</option>
                    </select>
                  </div>

                  {topic.outcomes && topic.resources && (
                    <div className="mt-4 grid grid-cols-1 gap-4 border-t border-border-subtle pt-4 sm:grid-cols-2">
                      <div>
                        <p className="text-[10px] font-semibold tracking-wide text-muted uppercase">
                          Learning outcomes
                        </p>
                        <ul className="mt-2 space-y-1.5 text-xs text-secondary">
                          {topic.outcomes.map((o) => (
                            <li key={o}>• {o}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-[10px] font-semibold tracking-wide text-muted uppercase">
                          Resources
                        </p>
                        <div className="mt-2 space-y-2 text-xs">
                          {topic.resources.map((res) => (
                            <div key={res.label} className="flex items-center gap-2">
                              <span
                                className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${res.type === "FREE"
                                    ? "bg-(--status-success-bg) text-(--status-success-text)"
                                    : "bg-(--status-warning-bg) text-(--status-warning-text)"
                                  }`}
                              >
                                {res.type}
                              </span>
                              <span className="text-primary">{res.label}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Sidebar */}
        <aside className="space-y-5">
          {/* Plan settings */}
          <section className="rounded-2xl border border-border-subtle bg-surface p-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-primary/10 text-brand-primary">
                <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              </span>
              <h3 className="font-display text-base font-bold text-primary">
                Plan settings
              </h3>
            </div>
            <p className="mt-1 text-xs text-secondary">
              Adjust the pace to fit your schedule.
            </p>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label
                  htmlFor="roadmap-duration"
                  className="block text-[10px] font-semibold tracking-wide text-muted uppercase"
                >
                  Duration
                </label>
                <div className="relative">
                  <select
                    id="roadmap-duration"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-border-subtle bg-surface py-2 pr-7 pl-3 text-xs font-semibold text-primary focus:border-(--focus-indicator) focus:outline-none"
                  >
                    <option value="8 weeks">8 weeks</option>
                    <option value="12 weeks">12 weeks</option>
                    <option value="16 weeks">16 weeks</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
                </div>
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="roadmap-pace"
                  className="block text-[10px] font-semibold tracking-wide text-muted uppercase"
                >
                  Weekly pace
                </label>
                <div className="relative">
                  <select
                    id="roadmap-pace"
                    value={weeklyPace}
                    onChange={(e) => setWeeklyPace(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-border-subtle bg-surface py-2 pr-7 pl-3 text-xs font-semibold text-primary focus:border-(--focus-indicator) focus:outline-none"
                  >
                    <option value="5 hours / week">5 hours / week</option>
                    <option value="10 hours / week">10 hours / week</option>
                    <option value="15 hours / week">15 hours / week</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
                </div>
              </div>
            </div>

            <p className="mt-3 text-[11px] text-muted">
              AI baseline and your edits are kept separately. Changing pace does
              not reset topic progress.
            </p>
          </section>

          {/* Regenerate roadmap */}
          <section className="rounded-2xl border border-border-subtle bg-surface p-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-(--status-warning-bg) text-(--status-warning)">
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
              </span>
              <h3 className="font-display text-base font-bold text-primary">
                Regenerate roadmap
              </h3>
            </div>
            <p className="mt-2 text-xs text-secondary">
              Create a proposed new version if your goals or target role have
              changed.
            </p>
            <button
              type="button"
              className="mt-4 w-full rounded-xl border border-border-control bg-surface px-4 py-2 text-xs font-semibold text-primary transition-colors hover:bg-surface-raised"
            >
              Preview changes
            </button>
          </section>

          {/* Suggested next topic */}
          {nextTopic && (
            <section className="rounded-2xl border border-border-subtle bg-surface p-5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-(--status-info-bg) text-(--status-info)">
                  <TrendingUp className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="font-display text-base font-bold text-primary">
                  Suggested next topic
                </h3>
              </div>
              <p className="mt-3 text-sm font-semibold text-primary">
                {nextTopic.title}
              </p>
              <p className="mt-1 text-xs text-muted">
                First Not Started topic in the current plan.
              </p>
              <span className="mt-3 inline-flex rounded-full border border-border-subtle bg-surface-raised px-2.5 py-0.5 text-[10px] font-semibold text-secondary">
                {nextTopic.status}
              </span>
            </section>
          )}
        </aside>
      </div>

      {/* Bottom Note */}
      <div className="rounded-xl border border-border-subtle bg-surface-raised px-4 py-3 text-xs text-secondary">
        <strong className="text-primary">Progress is self-reported</strong> ·
        Topics change status only when you update them. Completion is not
        inferred from opening a resource.
      </div>
    </div>
  );
}

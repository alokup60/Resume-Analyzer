import { useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  Clock,
  RefreshCw,
  SlidersHorizontal,
  TrendingUp,
} from "lucide-react";
import { apiRequest } from "../../services/api/apiClient.ts";
import { Alert, Badge, Button, Card } from "../../components/ui/index.ts";
import { Select } from "../../components/forms/index.ts";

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
  const [resetNotice, setResetNotice] = useState<string | null>(null);

  const handleResetBaseline = () => {
    setPlanVersion("baseline");
    setDuration("8 weeks");
    setWeeklyPace("5 hours / week");
    setTopics((prev) => prev.map((t) => ({ ...t, status: "NOT STARTED" })));
    setResetNotice("Roadmap reset to baseline.");
  };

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
        <div className="type-caption flex flex-wrap items-center gap-2.5">
          <span className="type-eyebrow text-muted">
            Plan version
          </span>
          <Button
            size="sm"
            variant="secondary"
            onClick={() => setPlanVersion("baseline")}
            className={`!rounded-full !py-1 ${planVersion === "baseline"
              ? "!border-status-warning-border !bg-status-warning-bg !text-status-warning-text"
              : ""
              }`}
          >
            AI BASELINE
          </Button>
          <Button
            size="sm"
            variant="secondary"
            onClick={() => setPlanVersion("edits")}
            className={`!rounded-full !py-1 ${planVersion === "edits"
              ? "!border-status-info-border !bg-status-info-bg !text-status-info-text"
              : ""
              }`}
          >
            YOUR EDITS
          </Button>
          <span className="hidden text-muted sm:inline">
            Baseline preserved separately from your custom changes.
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="secondary"
            onClick={() => setPlanVersion("edits")}
          >
            Customize plan
          </Button>
          <Button
            size="sm"
            variant="primary"
            onClick={() => {
              setPlanVersion("baseline");
              setTopics((prev) =>
                prev.map((t) => ({ ...t, status: "NOT STARTED" })),
              );
            }}
          >
            Reset baseline
          </Button>
        </div>
      </div>

      {/* Progress Card */}
      <section className="rounded-2xl border border-border-subtle bg-surface p-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="type-eyebrow text-muted">
              Your roadmap progress
            </p>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="type-page-title text-primary">
                {stats.percent}%
              </span>
              <span className="type-caption text-secondary">completed</span>
            </div>
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-canvas">
              <div
                className="h-full rounded-full bg-brand-primary transition-all"
                style={{ width: `${stats.percent}%` }}
              />
            </div>
            <p className="type-caption mt-2 text-muted">
              Progress updates when you manually mark a topic In Progress or
              Completed.
            </p>
          </div>

          <div className="grid grid-cols-4 gap-6 border-t border-border-subtle pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
            <div>
              <p className="type-section-title text-primary">
                {totalTopicsCount}
              </p>
              <p className="type-caption text-muted">Total topics</p>
            </div>
            <div>
              <p className="type-section-title text-primary">
                {stats.completed}
              </p>
              <p className="type-caption text-muted">Completed</p>
            </div>
            <div>
              <p className="type-section-title text-primary">
                {stats.inProgress}
              </p>
              <p className="type-caption text-muted">In progress</p>
            </div>
            <div>
              <p className="type-section-title text-primary">
                {stats.notStarted}
              </p>
              <p className="type-caption text-muted">Not started</p>
            </div>
          </div>
        </div>

        <div className="type-caption mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-3 text-secondary">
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
            <span className="type-caption rounded-full border border-border-subtle bg-surface px-3 py-1 !font-semibold text-secondary">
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
                  <h3 className="type-card-title text-primary">
                    {targetRole ? `Stage 1 · ${targetRole} foundations` : "Stage 1 · Core foundations"}
                  </h3>
                  <p className="type-caption text-muted">
                    {duration} · {totalTopicsCount} topics
                  </p>
                </div>
              </div>
              <span className="type-caption rounded-full border border-border-subtle bg-surface-raised px-2.5 py-0.5 !font-semibold text-secondary">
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
                      <span className="type-caption flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border-subtle bg-surface !font-semibold text-secondary">
                        {topic.id}
                      </span>
                      <div>
                        <p className="type-body-sm !font-semibold text-primary">
                          {topic.title}
                        </p>
                        <p className="type-caption text-muted">
                          {topic.outcomes ? topic.description : topic.stage}
                        </p>
                      </div>
                    </div>

                    <Select
                      variant="pill"
                      size="xs"
                      aria-label={`Status for ${topic.title}`}
                      value={topic.status}
                      onChange={(nextValue) =>
                        handleStatusChange(topic.id, nextValue as TopicStatus)
                      }
                      options={[
                        { value: "NOT STARTED", label: "NOT STARTED" },
                        { value: "IN PROGRESS", label: "IN PROGRESS" },
                        { value: "COMPLETED", label: "COMPLETED" },
                      ]}
                    />
                  </div>

                  {topic.outcomes && topic.resources && (
                    <div className="mt-4 grid grid-cols-1 gap-4 border-t border-border-subtle pt-4 sm:grid-cols-2">
                      <div>
                        <p className="type-eyebrow text-muted">
                          Learning outcomes
                        </p>
                        <ul className="type-caption mt-2 space-y-1.5 text-secondary">
                          {topic.outcomes.map((o) => (
                            <li key={o}>• {o}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="type-eyebrow text-muted">
                          Resources
                        </p>
                        <div className="type-caption mt-2 space-y-2">
                          {topic.resources.map((res) => (
                            <div key={res.label} className="flex items-center gap-2">
                              <span
                                className={`type-caption rounded-full px-2 py-0.5 !font-semibold ${res.type === "FREE"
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
              <h3 className="type-card-title text-primary">
                Plan settings
              </h3>
            </div>
            <p className="type-caption mt-1 text-secondary">
              Adjust the pace to fit your schedule.
            </p>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <Select
                id="roadmap-duration"
                label="Duration"
                size="sm"
                value={duration}
                onChange={setDuration}
                options={[
                  { value: "8 weeks", label: "8 weeks" },
                  { value: "12 weeks", label: "12 weeks" },
                  { value: "16 weeks", label: "16 weeks" },
                ]}
              />

              <Select
                id="roadmap-pace"
                label="Weekly pace"
                size="sm"
                value={weeklyPace}
                onChange={setWeeklyPace}
                options={[
                  { value: "5 hours / week", label: "5 hours / week" },
                  { value: "10 hours / week", label: "10 hours / week" },
                  { value: "15 hours / week", label: "15 hours / week" },
                ]}
              />
            </div>

            <p className="type-caption mt-3 text-muted">
              AI baseline and your edits are kept separately. Changing pace does
              not reset topic progress.
            </p>
          </section>

          {/* Regenerate roadmap */}
          <Card className="p-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-status-warning-bg text-status-warning">
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
              </span>
              <h3 className="type-card-title text-primary">
                Regenerate roadmap
              </h3>
            </div>
            <p className="type-caption mt-2 text-secondary">
              Create a proposed new version if your goals or target role have
              changed.
            </p>
            <Button
              variant="secondary"
              size="sm"
              className="mt-4 w-full"
              onClick={handleResetBaseline}
            >
              Reset to baseline
            </Button>
            {resetNotice && (
              <Alert tone="success" className="mt-3">
                {resetNotice}
              </Alert>
            )}
          </Card>

          {/* Suggested next topic */}
          {nextTopic && (
            <Card className="p-5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-status-info-bg text-status-info">
                  <TrendingUp className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="type-card-title text-primary">
                  Suggested next topic
                </h3>
              </div>
              <p className="type-body-sm mt-3 !font-semibold text-primary">
                {nextTopic.title}
              </p>
              <p className="type-caption mt-1 text-muted">
                First Not Started topic in the current plan.
              </p>
              <Badge
                tone={
                  nextTopic.status === "COMPLETED"
                    ? "success"
                    : nextTopic.status === "IN PROGRESS"
                      ? "info"
                      : "pending"
                }
                className="mt-3"
              >
                {nextTopic.status}
              </Badge>
            </Card>
          )}
        </aside>
      </div>

      {/* Bottom Note */}
      <div className="type-caption rounded-xl border border-border-subtle bg-surface-raised px-4 py-3 text-secondary">
        <strong className="text-primary">Progress is self-reported</strong> ·
        Topics change status only when you update them. Completion is not
        inferred from opening a resource.
      </div>
    </div>
  );
}

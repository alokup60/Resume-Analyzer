import { Check, HelpCircle, X } from "lucide-react";
import type { EvaluatedSkillItem, SkillCategory } from "./analysesApi.ts";

interface SkillsGapTabProps {
  skills?: readonly EvaluatedSkillItem[];
  onViewRoadmap: () => void;
}

const SUMMARY_CARDS = [
  {
    title: "Matched",
    subtitle: "Evidence found",
    count: "06",
    ring: "bg-(--status-success-bg) text-(--status-success-text) border-(--status-success-border)/30",
  },
  {
    title: "Partially Matched",
    subtitle: "Some evidence found",
    count: "04",
    ring: "bg-(--status-warning-bg) text-(--status-warning-text) border-(--status-warning-border)/30",
  },
  {
    title: "Missing Evidence",
    subtitle: "No resume evidence",
    count: "03",
    ring: "bg-(--status-info-bg) text-(--status-info-text) border-(--status-info-border)/30",
  },
  {
    title: "Unclear Evidence",
    subtitle: "Evidence is ambiguous",
    count: "02",
    ring: "bg-(--status-pending-bg) text-(--status-pending-text) border-(--status-pending-border)/30",
  },
];

const SKILL_CATEGORIES = [
  {
    title: "Matched",
    subtitle: "Evidence in the resume aligns with the skill.",
    countLabel: "6 SKILLS",
    icon: Check,
    iconStyle: "bg-(--status-success-bg) text-(--status-success)",
    skills: [
      {
        name: "JavaScript",
        level: "Advanced",
        note: "Evidence details are available from the source resume.",
      },
      { name: "HTML & CSS", level: "Advanced" },
      { name: "Responsive Design", level: "Intermediate" },
    ],
  },
  {
    title: "Partially Matched",
    subtitle: "Some relevant evidence is present, but incomplete.",
    countLabel: "4 SKILLS",
    icon: HelpCircle,
    iconStyle: "bg-(--status-warning-bg) text-(--status-warning)",
    skills: [
      { name: "React", level: "Intermediate" },
      { name: "TypeScript", level: "Insufficient Evidence" },
      { name: "Testing", level: "Insufficient Evidence" },
    ],
  },
  {
    title: "Missing Evidence",
    subtitle: "No supporting evidence was found in the resume.",
    countLabel: "3 SKILLS",
    icon: X,
    iconStyle: "bg-(--status-info-bg) text-(--status-info)",
    skills: [
      { name: "Automated Testing", level: "Insufficient Evidence" },
      { name: "Accessibility", level: "Insufficient Evidence" },
      { name: "Performance Profiling", level: "Insufficient Evidence" },
    ],
  },
  {
    title: "Unclear Evidence",
    subtitle: "The available resume information is ambiguous.",
    countLabel: "2 SKILLS",
    icon: HelpCircle,
    iconStyle: "bg-(--status-pending-bg) text-(--status-pending)",
    skills: [
      { name: "State Management", level: "Insufficient Evidence" },
      { name: "API Integration", level: "Insufficient Evidence" },
    ],
  },
];

const CATEGORY_META: Record<
  SkillCategory,
  {
    subtitle: string;
    cardSubtitle: string;
    ring: string;
    icon: typeof Check;
    iconStyle: string;
  }
> = {
  Matched: {
    subtitle: "Evidence in the resume aligns with the skill.",
    cardSubtitle: "Evidence found",
    ring: "bg-(--status-success-bg) text-(--status-success-text) border-(--status-success-border)/30",
    icon: Check,
    iconStyle: "bg-(--status-success-bg) text-(--status-success)",
  },
  "Partially Matched": {
    subtitle: "Some relevant evidence is present, but incomplete.",
    cardSubtitle: "Some evidence found",
    ring: "bg-(--status-warning-bg) text-(--status-warning-text) border-(--status-warning-border)/30",
    icon: HelpCircle,
    iconStyle: "bg-(--status-warning-bg) text-(--status-warning)",
  },
  "Missing Evidence": {
    subtitle: "No supporting evidence was found in the resume.",
    cardSubtitle: "No resume evidence",
    ring: "bg-(--status-info-bg) text-(--status-info-text) border-(--status-info-border)/30",
    icon: X,
    iconStyle: "bg-(--status-info-bg) text-(--status-info)",
  },
  "Unclear Evidence": {
    subtitle: "The available resume information is ambiguous.",
    cardSubtitle: "Evidence is ambiguous",
    ring: "bg-(--status-pending-bg) text-(--status-pending-text) border-(--status-pending-border)/30",
    icon: HelpCircle,
    iconStyle: "bg-(--status-pending-bg) text-(--status-pending)",
  },
};

export function SkillsGapTab({ skills, onViewRoadmap }: SkillsGapTabProps) {
  const hasLiveSkills = Array.isArray(skills) && skills.length > 0;
  const order: readonly SkillCategory[] = [
    "Matched",
    "Partially Matched",
    "Missing Evidence",
    "Unclear Evidence",
  ];

  const cards = hasLiveSkills
    ? order.map((cat) => {
        const count = skills.filter((s) => s.category === cat).length;
        return {
          title: cat,
          subtitle: CATEGORY_META[cat].cardSubtitle,
          count: String(count).padStart(2, "0"),
          ring: CATEGORY_META[cat].ring,
        };
      })
    : SUMMARY_CARDS;

  const categories = hasLiveSkills
    ? order.map((cat) => {
        const list = skills
          .filter((s) => s.category === cat)
          .map((s) => ({
            name: s.name,
            level: s.proficiency,
            note: s.note,
          }));
        return {
          title: cat,
          subtitle: CATEGORY_META[cat].subtitle,
          countLabel: `${list.length} ${list.length === 1 ? "SKILL" : "SKILLS"}`,
          icon: CATEGORY_META[cat].icon,
          iconStyle: CATEGORY_META[cat].iconStyle,
          skills: list,
        };
      })
    : SKILL_CATEGORIES;

  return (
    <div className="space-y-6">
      {/* How to read these results */}
      <section className="flex items-start gap-3.5 rounded-2xl border border-border-subtle bg-surface p-5">
        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-(--status-warning-bg) text-(--status-warning)">
          <HelpCircle className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="space-y-1 text-xs leading-relaxed text-secondary">
          <h2 className="font-display text-sm font-bold text-primary">How to read these results</h2>
          <p>
            Categories describe the evidence found in your resume—not a verdict on your actual
            ability. &ldquo;Missing Evidence&rdquo; means the resume does not show evidence for that
            skill; it does not mean you lack the skill. Proficiency is estimated only when
            sufficient evidence is available.
          </p>
        </div>
      </section>

      {/* 4 Summary Metric Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <div
            key={card.title}
            className="flex items-center justify-between rounded-2xl border border-border-subtle bg-surface p-4"
          >
            <div>
              <p className="text-sm font-bold text-primary">{card.title}</p>
              <p className="mt-0.5 text-xs text-muted">{card.subtitle}</p>
            </div>
            <span
              className={`flex h-10 w-10 items-center justify-center rounded-full border text-sm font-bold ${card.ring}`}
            >
              {card.count}
            </span>
          </div>
        ))}
      </div>

      {/* Skills by evidence category */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-bold text-primary">
              Skills by evidence category
            </h2>
            <p className="text-xs text-secondary">
              Review supporting resume evidence and proficiency estimates.
            </p>
          </div>
          <span className="rounded-full border border-border-subtle bg-surface px-3 py-1 text-[11px] font-semibold tracking-wide text-secondary">
            ALL CATEGORIES
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <section
                key={category.title}
                className="rounded-2xl border border-border-subtle bg-surface p-5"
              >
                <div className="flex items-start justify-between gap-3 border-b border-border-subtle pb-3.5">
                  <div className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${category.iconStyle}`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-primary">
                        {category.title}
                      </h3>
                      <p className="text-xs text-muted">{category.subtitle}</p>
                    </div>
                  </div>
                  <span className="rounded-full border border-border-subtle bg-surface-raised px-2.5 py-0.5 text-[10px] font-semibold text-secondary">
                    {category.countLabel}
                  </span>
                </div>

                <div className="mt-2 divide-y divide-border-subtle">
                  {category.skills.length === 0 ? (
                    <p className="py-4 text-xs text-muted">
                      No skills categorized under {category.title}.
                    </p>
                  ) : (
                    category.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="flex items-center justify-between gap-3 py-3"
                      >
                        <div>
                          <p className="text-sm font-semibold text-primary">{skill.name}</p>
                          {skill.note && <p className="mt-0.5 text-xs text-muted">{skill.note}</p>}
                        </div>
                        <span className="shrink-0 rounded-full border border-border-subtle bg-canvas px-2.5 py-0.5 text-[11px] font-medium text-secondary">
                          {skill.level}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </section>
            );
          })}
        </div>
      </div>

      {/* Bottom CTA Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border-subtle bg-surface-raised p-5">
        <div>
          <p className="font-display text-base font-bold text-primary">
            Turn your skill gaps into a learning plan
          </p>
          <p className="mt-0.5 text-xs text-secondary">
            Review suggested topics and build a personalized roadmap.
          </p>
        </div>
        <button
          type="button"
          onClick={onViewRoadmap}
          className="rounded-xl bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-deep"
        >
          View learning roadmap
        </button>
      </div>
    </div>
  );
}

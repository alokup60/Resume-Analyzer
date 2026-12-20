import { AppError } from "../../shared/errors/AppError.js";
import { roadmapsRepository } from "./roadmaps.repository.js";
import type { RoadmapDocument } from "./roadmaps.model.js";
import type { RoadmapDTO, RoadmapTopicItem, TopicStatus } from "./roadmaps.types.js";

const DEFAULT_REACT_TOPICS: readonly RoadmapTopicItem[] = [
  {
    id: 1,
    title: "React fundamentals and component thinking",
    stage: "Stage 1 · React foundations",
    description: "Build reusable UI with clean props, state boundaries, and composition.",
    status: "COMPLETED",
    outcomes: ["Compose reusable components", "Design clean prop interfaces"],
    resources: [
      { type: "FREE", label: "Official React Documentation" },
      { type: "PAID", label: "Interactive React Architecture Workshop" },
    ],
  },
  {
    id: 2,
    title: "TypeScript patterns for React hooks",
    stage: "Stage 1 · React foundations",
    description: "Type custom hooks, discriminated unions, and async API responses safely.",
    status: "COMPLETED",
    outcomes: ["Author strictly typed custom hooks", "Model async states safely"],
    resources: [{ type: "FREE", label: "React TypeScript Cheatsheet" }],
  },
  {
    id: 3,
    title: "Accessible forms and WCAG 2.2 AA flows",
    stage: "Stage 2 · UI quality",
    description: "Implement semantic labels, live regions, keyboard focus, and color contrast.",
    status: "IN PROGRESS",
    outcomes: ["Wire accessible error alerts", "Verify keyboard navigation"],
    resources: [{ type: "FREE", label: "WAI-ARIA Authoring Practices Guide" }],
  },
  {
    id: 4,
    title: "State management with Redux Toolkit",
    stage: "Stage 2 · Application state",
    description: "Organize feature slices and server-state synchronization patterns.",
    status: "NOT STARTED",
    outcomes: ["Structure domain slices", "Handle loading & retry transitions"],
    resources: [
      { type: "FREE", label: "Redux Toolkit Essentials" },
      { type: "PAID", label: "Production State Patterns Course" },
    ],
  },
  {
    id: 5,
    title: "Automated testing with Vitest and Playwright",
    stage: "Stage 3 · Verification",
    description: "Cover component state machines, API contracts, and accessibility regressions.",
    status: "NOT STARTED",
    outcomes: ["Test async flows deterministically", "Automate WCAG checks"],
    resources: [{ type: "FREE", label: "Playwright & Vitest Testing Guides" }],
  },
  {
    id: 6,
    title: "Performance profiling and bundle optimization",
    stage: "Stage 3 · Production readiness",
    description: "Measure Core Web Vitals, eliminate layout shifts, and trim render work.",
    status: "NOT STARTED",
    outcomes: ["Profile re-renders cleanly", "Reduce bundle footprint"],
    resources: [{ type: "FREE", label: "web.dev Core Web Vitals" }],
  },
];

function cloneTopics(topics: readonly RoadmapTopicItem[]): RoadmapTopicItem[] {
  return topics.map((t) => ({
    ...t,
    outcomes: [...t.outcomes],
    resources: t.resources.map((r) => ({ ...r })),
  }));
}

function toRoadmapDTO(doc: RoadmapDocument): RoadmapDTO {
  const totalCount = doc.topics.length;
  const completedCount = doc.topics.filter((t) => t.status === "COMPLETED").length;
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  const nextTopic =
    doc.topics.find((t) => t.status === "IN PROGRESS") ??
    doc.topics.find((t) => t.status === "NOT STARTED");

  return {
    id: doc._id.toString(),
    analysisId: doc.analysisId ? doc.analysisId.toString() : null,
    targetRole: doc.targetRole,
    duration: doc.duration,
    weeklyPace: doc.weeklyPace,
    completedCount,
    totalCount,
    progressPercent,
    nextTopicTitle: nextTopic?.title ?? "All roadmap topics completed",
    topics: doc.topics,
  };
}

export const roadmapsService = {
  async getOrCreateActiveRoadmap(userId: string): Promise<RoadmapDTO> {
    const existing = await roadmapsRepository.findLatestForUser(userId);
    if (existing) {
      return toRoadmapDTO(existing);
    }

    const baseline = cloneTopics(DEFAULT_REACT_TOPICS);
    const created = await roadmapsRepository.create({
      userId,
      targetRole: "React Developer",
      duration: "8 weeks",
      weeklyPace: "5 hours / week",
      baselineTopics: cloneTopics(baseline),
      topics: baseline,
    });

    return toRoadmapDTO(created);
  },

  async updateTopicStatus(
    userId: string,
    roadmapId: string,
    topicId: number,
    status: TopicStatus,
  ): Promise<RoadmapDTO> {
    const doc = await roadmapsRepository.findByIdForUser(roadmapId, userId);
    if (!doc) {
      throw new AppError("Roadmap not found.", 404);
    }

    const topic = doc.topics.find((item) => item.id === topicId);
    if (!topic) {
      throw new AppError("Roadmap topic not found.", 404);
    }

    topic.status = status;
    await roadmapsRepository.save(doc);
    return toRoadmapDTO(doc);
  },

  async updateRoadmapSettings(
    userId: string,
    roadmapId: string,
    input: {
      duration?: string;
      weeklyPace?: string;
      resetToBaseline?: boolean;
    },
  ): Promise<RoadmapDTO> {
    const doc = await roadmapsRepository.findByIdForUser(roadmapId, userId);
    if (!doc) {
      throw new AppError("Roadmap not found.", 404);
    }

    if (input.duration !== undefined) {
      doc.duration = input.duration;
    }
    if (input.weeklyPace !== undefined) {
      doc.weeklyPace = input.weeklyPace;
    }
    if (input.resetToBaseline) {
      doc.topics = cloneTopics(doc.baselineTopics);
    }

    await roadmapsRepository.save(doc);
    return toRoadmapDTO(doc);
  },
};

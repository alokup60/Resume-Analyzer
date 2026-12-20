export type TopicStatus = "NOT STARTED" | "IN PROGRESS" | "COMPLETED";

export interface RoadmapResourceItem {
  type: "FREE" | "PAID";
  label: string;
}

export interface RoadmapTopicItem {
  id: number;
  title: string;
  stage: string;
  description: string;
  status: TopicStatus;
  outcomes: string[];
  resources: RoadmapResourceItem[];
}

export interface RoadmapDTO {
  id: string;
  analysisId: string | null;
  targetRole: string;
  duration: string;
  weeklyPace: string;
  completedCount: number;
  totalCount: number;
  progressPercent: number;
  nextTopicTitle: string;
  topics: RoadmapTopicItem[];
}

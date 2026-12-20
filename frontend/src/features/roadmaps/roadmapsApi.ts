import { apiRequest } from "../../services/api/apiClient.ts";

export type TopicStatus = "NOT STARTED" | "IN PROGRESS" | "COMPLETED";

export interface RoadmapTopicDTO {
  id: number;
  title: string;
  stage: string;
  description: string;
  status: TopicStatus;
  outcomes: string[];
  resources: { type: "FREE" | "PAID"; label: string }[];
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
  topics: RoadmapTopicDTO[];
}

export const roadmapsApi = {
  getActiveRoadmap() {
    return apiRequest<{ roadmap: RoadmapDTO }>("/roadmaps/active", { method: "GET" });
  },

  updateTopicStatus(roadmapId: string, topicId: number, status: TopicStatus) {
    return apiRequest<{ roadmap: RoadmapDTO }>(
      `/roadmaps/${encodeURIComponent(roadmapId)}/topics/${topicId}`,
      {
        method: "PATCH",
        body: JSON.stringify({ status }),
      },
    );
  },

  updateSettings(
    roadmapId: string,
    input: { duration?: string; weeklyPace?: string; resetToBaseline?: boolean },
  ) {
    return apiRequest<{ roadmap: RoadmapDTO }>(`/roadmaps/${encodeURIComponent(roadmapId)}`, {
      method: "PATCH",
      body: JSON.stringify(input),
    });
  },
};

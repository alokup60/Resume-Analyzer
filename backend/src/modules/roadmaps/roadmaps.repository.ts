import { RoadmapModel, type RoadmapDocument } from "./roadmaps.model.js";
import type { RoadmapTopicItem } from "./roadmaps.types.js";

export const roadmapsRepository = {
  findLatestForUser(userId: string): Promise<RoadmapDocument | null> {
    return RoadmapModel.findOne({ userId }).sort({ updatedAt: -1 }).exec();
  },

  findByIdForUser(id: string, userId: string): Promise<RoadmapDocument | null> {
    return RoadmapModel.findOne({ _id: id, userId }).exec();
  },

  create(data: {
    userId: string;
    analysisId?: string;
    targetRole: string;
    duration: string;
    weeklyPace: string;
    baselineTopics: RoadmapTopicItem[];
    topics: RoadmapTopicItem[];
  }): Promise<RoadmapDocument> {
    return RoadmapModel.create(data);
  },

  save(doc: RoadmapDocument): Promise<RoadmapDocument> {
    return doc.save();
  },
};

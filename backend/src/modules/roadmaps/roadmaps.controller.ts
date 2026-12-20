import type { Request, Response } from "express";
import { getAuthContext } from "../../middleware/requireAuth.js";
import { sendErrorResponse } from "../../shared/errors/AppError.js";
import { updateRoadmapSettingsSchema, updateRoadmapTopicSchema } from "./roadmaps.schema.js";
import { roadmapsService } from "./roadmaps.service.js";

export const roadmapsController = {
  async getActive(_req: Request, res: Response): Promise<void> {
    try {
      const { userId } = getAuthContext(res);
      const roadmap = await roadmapsService.getOrCreateActiveRoadmap(userId);
      res.status(200).json({ roadmap });
    } catch (err) {
      sendErrorResponse(res, err);
    }
  },

  async updateTopic(req: Request, res: Response): Promise<void> {
    const parsed = updateRoadmapTopicSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ message: parsed.error.issues[0]?.message ?? "Invalid topic status." });
      return;
    }

    const roadmapId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const rawTopicId = Array.isArray(req.params.topicId)
      ? req.params.topicId[0]
      : req.params.topicId;
    const topicId = Number(rawTopicId);

    if (!roadmapId || !Number.isInteger(topicId) || topicId <= 0) {
      res.status(400).json({ message: "Valid roadmap ID and topic ID are required." });
      return;
    }

    try {
      const { userId } = getAuthContext(res);
      const roadmap = await roadmapsService.updateTopicStatus(
        userId,
        roadmapId,
        topicId,
        parsed.data.status,
      );
      res.status(200).json({ roadmap });
    } catch (err) {
      sendErrorResponse(res, err);
    }
  },

  async updateSettings(req: Request, res: Response): Promise<void> {
    const parsed = updateRoadmapSettingsSchema.safeParse(req.body);
    if (!parsed.success) {
      res
        .status(400)
        .json({ message: parsed.error.issues[0]?.message ?? "Invalid roadmap settings." });
      return;
    }

    const roadmapId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    if (!roadmapId) {
      res.status(400).json({ message: "Roadmap ID is required." });
      return;
    }

    try {
      const { userId } = getAuthContext(res);
      const roadmap = await roadmapsService.updateRoadmapSettings(userId, roadmapId, parsed.data);
      res.status(200).json({ roadmap });
    } catch (err) {
      sendErrorResponse(res, err);
    }
  },
};

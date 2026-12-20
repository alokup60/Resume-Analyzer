import type { Request, Response } from "express";
import { getAuthContext } from "../../middleware/requireAuth.js";
import { sendErrorResponse } from "../../shared/errors/AppError.js";
import { createAnalysisSchema } from "./analyses.schema.js";
import { analysesService } from "./analyses.service.js";

export const analysesController = {
  async list(_req: Request, res: Response): Promise<void> {
    try {
      const { userId } = getAuthContext(res);
      const data = await analysesService.listAnalyses(userId);
      res.status(200).json(data);
    } catch (err) {
      sendErrorResponse(res, err);
    }
  },

  async getOne(req: Request, res: Response): Promise<void> {
    try {
      const { userId } = getAuthContext(res);
      const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
      if (!id) {
        res.status(400).json({ message: "Analysis ID is required." });
        return;
      }
      const analysis = await analysesService.getAnalysisById(userId, id);
      res.status(200).json({ analysis });
    } catch (err) {
      sendErrorResponse(res, err);
    }
  },

  async create(req: Request, res: Response): Promise<void> {
    const parsed = createAnalysisSchema.safeParse(req.body);
    if (!parsed.success) {
      res
        .status(400)
        .json({ message: parsed.error.issues[0]?.message ?? "Invalid analysis request." });
      return;
    }

    try {
      const { userId } = getAuthContext(res);
      const analysis = await analysesService.createAnalysis(userId, parsed.data);
      res.status(201).json({ analysis });
    } catch (err) {
      sendErrorResponse(res, err);
    }
  },

  async remove(req: Request, res: Response): Promise<void> {
    try {
      const { userId } = getAuthContext(res);
      const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
      if (!id) {
        res.status(400).json({ message: "Analysis ID is required." });
        return;
      }
      await analysesService.deleteAnalysis(userId, id);
      res.status(200).json({ message: "Analysis deleted." });
    } catch (err) {
      sendErrorResponse(res, err);
    }
  },
};

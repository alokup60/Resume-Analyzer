import type { Request, Response } from "express";
import { getAuthContext } from "../../middleware/requireAuth.js";
import { sendErrorResponse } from "../../shared/errors/AppError.js";
import { createResumeSchema } from "./resumes.schema.js";
import { resumesService } from "./resumes.service.js";

export const resumesController = {
  async list(_req: Request, res: Response): Promise<void> {
    try {
      const { userId } = getAuthContext(res);
      const resumes = await resumesService.listResumes(userId);
      res.status(200).json({ resumes });
    } catch (err) {
      sendErrorResponse(res, err);
    }
  },

  async create(req: Request, res: Response): Promise<void> {
    const parsed = createResumeSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ message: parsed.error.issues[0]?.message ?? "Invalid resume input." });
      return;
    }

    try {
      const { userId } = getAuthContext(res);
      const resume = await resumesService.createResume(userId, parsed.data);
      res.status(201).json({ resume });
    } catch (err) {
      sendErrorResponse(res, err);
    }
  },

  async remove(req: Request, res: Response): Promise<void> {
    try {
      const { userId } = getAuthContext(res);
      const resumeId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
      if (!resumeId) {
        res.status(400).json({ message: "Resume ID is required." });
        return;
      }
      await resumesService.deleteResume(userId, resumeId);
      res.status(200).json({ message: "Resume deleted." });
    } catch (err) {
      sendErrorResponse(res, err);
    }
  },

  async download(req: Request, res: Response): Promise<void> {
    try {
      const { userId } = getAuthContext(res);
      const resumeId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
      if (!resumeId) {
        res.status(400).json({ message: "Resume ID is required." });
        return;
      }
      const data = await resumesService.getDownloadUrl(userId, resumeId);
      res.status(200).json(data);
    } catch (err) {
      sendErrorResponse(res, err);
    }
  },
};

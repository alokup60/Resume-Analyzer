import { Router } from "express";
import { analysisRateLimiter } from "../../middleware/rateLimit.js";
import { requireAuth } from "../../middleware/requireAuth.js";
import { analysesController } from "./analyses.controller.js";

export const analysesRouter = Router();

analysesRouter.use(requireAuth);
analysesRouter.get("/", analysesController.list);
analysesRouter.post("/", analysisRateLimiter, analysesController.create);
analysesRouter.get("/:id", analysesController.getOne);
analysesRouter.delete("/:id", analysesController.remove);

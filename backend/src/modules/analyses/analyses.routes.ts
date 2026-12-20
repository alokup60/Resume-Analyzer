import { Router } from "express";
import { requireAuth } from "../../middleware/requireAuth.js";
import { analysesController } from "./analyses.controller.js";

export const analysesRouter = Router();

analysesRouter.use(requireAuth);
analysesRouter.get("/", analysesController.list);
analysesRouter.post("/", analysesController.create);
analysesRouter.get("/:id", analysesController.getOne);
analysesRouter.delete("/:id", analysesController.remove);

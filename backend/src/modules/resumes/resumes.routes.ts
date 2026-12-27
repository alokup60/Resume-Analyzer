import { Router } from "express";
import { requireAuth } from "../../middleware/requireAuth.js";
import { resumesController } from "./resumes.controller.js";

export const resumesRouter = Router();

resumesRouter.use(requireAuth);
resumesRouter.get("/", resumesController.list);
resumesRouter.post("/", resumesController.create);
resumesRouter.get("/:id/download", resumesController.download);
resumesRouter.delete("/:id", resumesController.remove);

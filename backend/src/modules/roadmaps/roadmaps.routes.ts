import { Router } from "express";
import { requireAuth } from "../../middleware/requireAuth.js";
import { roadmapsController } from "./roadmaps.controller.js";

export const roadmapsRouter = Router();

roadmapsRouter.use(requireAuth);
roadmapsRouter.get("/active", roadmapsController.getActive);
roadmapsRouter.patch("/:id", roadmapsController.updateSettings);
roadmapsRouter.patch("/:id/topics/:topicId", roadmapsController.updateTopic);

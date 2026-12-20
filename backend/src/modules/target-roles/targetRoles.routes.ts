import { Router } from "express";
import { requireAuth } from "../../middleware/requireAuth.js";
import { targetRolesController } from "./targetRoles.controller.js";

export const targetRolesRouter = Router();

targetRolesRouter.get("/", requireAuth, targetRolesController.list);

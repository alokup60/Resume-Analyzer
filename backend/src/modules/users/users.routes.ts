import { Router } from "express";
import { requireAuth } from "../../middleware/requireAuth.js";
import { usersController } from "./users.controller.js";

export const usersRouter = Router();

usersRouter.use(requireAuth);
usersRouter.get("/me", usersController.getMe);
usersRouter.patch("/me", usersController.updateMe);
usersRouter.patch("/me/password", usersController.changePassword);
usersRouter.delete("/me", usersController.deleteMe);

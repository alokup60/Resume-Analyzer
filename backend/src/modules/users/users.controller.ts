import type { Request, Response } from "express";
import { getAuthContext } from "../../middleware/requireAuth.js";
import { sendErrorResponse } from "../../shared/errors/AppError.js";
import { AUTH_COOKIE_NAME, getCookieOptions } from "../auth/auth.controller.js";
import { changePasswordSchema, updateProfileSchema } from "./users.schema.js";
import { usersService } from "./users.service.js";

export const usersController = {
  async getMe(_req: Request, res: Response): Promise<void> {
    try {
      const { userId } = getAuthContext(res);
      const user = await usersService.getProfile(userId);
      res.status(200).json({ user });
    } catch (err) {
      sendErrorResponse(res, err);
    }
  },

  async updateMe(req: Request, res: Response): Promise<void> {
    const parsed = updateProfileSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ message: parsed.error.issues[0]?.message ?? "Invalid profile input." });
      return;
    }

    try {
      const { userId } = getAuthContext(res);
      const user = await usersService.updateProfile(userId, parsed.data.name);
      res.status(200).json({ user });
    } catch (err) {
      sendErrorResponse(res, err);
    }
  },

  async changePassword(req: Request, res: Response): Promise<void> {
    const parsed = changePasswordSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ message: parsed.error.issues[0]?.message ?? "Invalid password input." });
      return;
    }

    try {
      const { userId } = getAuthContext(res);
      await usersService.changePassword(
        userId,
        parsed.data.currentPassword,
        parsed.data.newPassword,
      );
      res.status(200).json({ message: "Password updated successfully." });
    } catch (err) {
      sendErrorResponse(res, err);
    }
  },

  async deleteMe(_req: Request, res: Response): Promise<void> {
    try {
      const { userId } = getAuthContext(res);
      await usersService.deleteAccount(userId);
      res.clearCookie(AUTH_COOKIE_NAME, getCookieOptions());
      res.status(200).json({ message: "Account deleted." });
    } catch (err) {
      sendErrorResponse(res, err);
    }
  },
};

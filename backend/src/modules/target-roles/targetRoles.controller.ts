import type { Request, Response } from "express";
import { targetRolesService } from "./targetRoles.service.js";

export const targetRolesController = {
  list(req: Request, res: Response): void {
    const query = typeof req.query.q === "string" ? req.query.q : undefined;
    const roles = targetRolesService.listRoles(query);
    res.status(200).json({ roles });
  },
};

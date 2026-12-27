import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import { env } from "./config/env.js";
import { analysesRouter } from "./modules/analyses/analyses.routes.js";
import { authRouter } from "./modules/auth/auth.routes.js";
import { resumesRouter } from "./modules/resumes/resumes.routes.js";
import { roadmapsRouter } from "./modules/roadmaps/roadmaps.routes.js";
import { targetRolesRouter } from "./modules/target-roles/targetRoles.routes.js";
import { usersRouter } from "./modules/users/users.routes.js";

// ==========Configures Express, middleware and routes==========

// Create the Express application
export const app = express();

// Disable the X-Powered-By header
app.disable("x-powered-by");

// Enable CORS with credentials for cookie-based auth
app.use(
  cors({
    origin: env.CLIENT_ORIGIN,
    credentials: true,
  }),
);

// Parse incoming JSON request bodies and cookies (15mb accommodates base64-encoded 10 MB resumes)
app.use(express.json({ limit: "15mb" }));
app.use(cookieParser());

// Auth and domain routes
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/target-roles", targetRolesRouter);
app.use("/api/v1/resumes", resumesRouter);
app.use("/api/v1/analyses", analysesRouter);
app.use("/api/v1/roadmaps", roadmapsRouter);
app.use("/api/v1/users", usersRouter);

// Health-check endpoint
app.get("/api/v1/health", (_req, res) => {
  res.status(200).json({
    status: "ok",
    message: "Resume Analyzer API is running",
    timestamp: new Date().toISOString(),
    uptime: Math.floor(process.uptime()),
  });
});

// Handle unknown routes || Registers middleware app.use()
app.use((_req, res) => {
  res.status(404).json({
    status: "error",
    message: "Route not found",
  });
});

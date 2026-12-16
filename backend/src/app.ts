import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import { env } from "./config/env.js";
import { authRouter } from "./modules/auth/auth.routes.js";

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

// Parse incoming JSON request bodies and cookies
app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());

// Auth routes
app.use("/api/v1/auth", authRouter);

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

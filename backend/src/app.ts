import express from "express";


// ==========Configures Express, middleware and routes==========

// Create the Express application
export const app = express();

// Disable the X-Powered-By header
app.disable("x-powered-by");

// Parse incoming JSON request bodies
app.use(express.json({ limit: "1mb" }));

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
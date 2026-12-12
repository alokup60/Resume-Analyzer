import { app } from "./app.js";
import { env } from "./config/env.js";

// Starts the HTTP server and handles shutdown

// Start the HTTP server
const server = app.listen(env.PORT, env.HOST, () => {
    console.log(`Resume Analyzer API running at http://${env.HOST}:${env.PORT}`);
    console.log(
        `Environment: ${env.NODE_ENV}`
    );
    console.log(`Health check: http://${env.HOST}:${env.PORT}/api/v1/health`);
});

// Handle server startup errors
server.on("error", (error: NodeJS.ErrnoException) => {
    console.error("Server startup error:", error.message);
    process.exitCode = 1;
});

// Graceful shutdown
let isShuttingDown = false;

const shutdown = (signal: string) => {
    if (isShuttingDown) return;

    isShuttingDown = true;

    console.log(`\n${signal} received. Shutting down server...`);

    server.close((error) => {
        if (error) {
            console.error("Error during server shutdown:", error);
            process.exitCode = 1;
            return;
        }

        console.log("HTTP server closed successfully.");
    });
};

// Listen for termination signals
process.once("SIGINT", () => shutdown("SIGINT"));
process.once("SIGTERM", () => shutdown("SIGTERM"));
import { env } from "./config/env.js";
import { connectDatabase, disconnectDatabase } from "./config/mongodb.js";
import { app } from "./app.js";

let server: ReturnType<typeof app.listen> | undefined;
let isShuttingDown = false;

// Graceful shutdown
const shutdown = async (signal: string): Promise<void> => {
  if (isShuttingDown) return;

  isShuttingDown = true;

  console.log(`\n${signal} received. Shutting down...`);

  try {
    // Close HTTP server first
    if (server?.listening) {
      await new Promise<void>((resolve, reject) => {
        server!.close((error) => {
          if (error) {
            reject(error);
          } else {
            resolve();
          }
        });
      });
    }

    // Disconnect MongoDB
    await disconnectDatabase();

    console.log("Application shut down successfully.");
  } catch (error) {
    console.error("Shutdown error:", error);
    process.exitCode = 1;
  }
};

// Start application
const startServer = async (): Promise<void> => {
  try {
    // Connect to MongoDB before accepting requests
    await connectDatabase();

    // Start Express server
    server = app.listen(env.PORT, env.HOST, () => {
      console.log(`Resume Analyzer API running at http://${env.HOST}:${env.PORT}`);

      console.log(`Environment: ${env.NODE_ENV}`);
      console.log(`Health check: http://${env.HOST}:${env.PORT}/api/v1/health`);
    });

    server.on("error", (error: NodeJS.ErrnoException) => {
      console.error("HTTP server error:", error.message);
      process.exitCode = 1;
      void shutdown("SERVER_ERROR");
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);

    console.error("Application startup failed:", message);
    process.exitCode = 1;
  }
};

// Handle termination signals
process.once("SIGINT", () => void shutdown("SIGINT"));
process.once("SIGTERM", () => void shutdown("SIGTERM"));

// Start the application
void startServer();

// mongdb
// username = alokrajsngh_db_user
//pass = ubwl83GRf2kGWOIl

// mongodb+srv://alokrajsngh_db_user:ubwl83GRf2kGWOIl@cluster0.kutce3z.mongodb.net/resume_analyzer?retryWrites=true&w=majority

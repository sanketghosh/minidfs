// packages
import dotenv from "dotenv";
import { createServer } from "node:http";

// local modules
import app from "@/app";

dotenv.config();

const HOST = process.env.HOST || "127.0.0.1";
const PORT = Number(process.env.PORT) || 7000;

const server = createServer(app);

let isShuttingDown = false;

server.on("error", (error: NodeJS.ErrnoException) => {
  if (error.code === "EADDRINUSE") {
    console.error(`[SERVER ERROR] Port ${PORT} is already in use.`);
  } else {
    console.error("[SERVER ERROR]", error);
  }

  process.exitCode = 1;
});

server.listen(PORT, HOST, () => {
  console.log(`
-------------------------------------
➜ [AUTH SERVER]:       http://${HOST}:${PORT}
➜ [REFERENCE]:     http://${HOST}:${PORT}/api/auth/reference
➜ [HEALTHCHECK]:   http://${HOST}:${PORT}/api/auth/healthcheck
-------------------------------------
`);
});

const shutdown = (signal: NodeJS.Signals): void => {
  if (isShuttingDown) {
    console.log("[SERVER] Shutdown already in progress.");
    return;
  }

  isShuttingDown = true;

  console.log(`\n[SERVER] ${signal} received. Shutting down...`);

  // Prevent new connections and close existing connections gracefully.
  server.close((error) => {
    if (error) {
      console.error("[SERVER ERROR] Failed to close server:", error);
      process.exitCode = 1;
      return;
    }

    console.log("[SERVER] Stopped gracefully.");
  });

  // Force-close connections that remain open after the grace period.
  const forceShutdown = setTimeout(() => {
    console.error("[SERVER] Shutdown timed out. Forcing closure.");

    server.closeAllConnections();
    process.exitCode = 1;
  }, 10_000);

  forceShutdown.unref();
};

process.once("SIGINT", () => shutdown("SIGINT"));
process.once("SIGTERM", () => shutdown("SIGTERM"));

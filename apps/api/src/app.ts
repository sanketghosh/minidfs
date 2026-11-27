// packages
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";
import express from "express";

// local modules
import filesRoute from "@/modules/files/files.route";
import healthCheck from "@/modules/healthcheck/healthcheck.route";

dotenv.config();

const app = express();

app.use(morgan("common"));

app.use(
  cors({
    origin: ["http://localhost:5173"],
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"],
    exposedHeaders: ["Content-Length"],
    maxAge: 600,
    credentials: true,
  }),
);

// health check route
app.use("/api/auth", healthCheck);

// Better Auth route
app.use(express.json());

// File routes
app.use("/api/files", filesRoute);

export default app;

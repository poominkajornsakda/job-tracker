import express, { Application } from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes";
import jobRoutes from "./routes/job.routes";
import dashboardRoutes from "./routes/dashboard.routes";
import { errorMiddleware, notFoundMiddleware } from "./middleware/error.middleware";

export function createApp(): Application {
  const app = express();

  app.use(
    cors({
      origin: process.env.CORS_ORIGIN || "http://localhost:5173",
      credentials: true,
    })
  );
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  app.get("/api/health", (_req, res) => {
    res.status(200).json({ success: true, message: "API is running" });
  });

  app.use("/api/auth", authRoutes);
  app.use("/api/jobs", jobRoutes);
  app.use("/api/dashboard", dashboardRoutes);

  app.use(notFoundMiddleware);
  app.use(errorMiddleware);

  return app;
}

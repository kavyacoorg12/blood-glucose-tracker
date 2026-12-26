import express from "express";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/auth.routes";
import readingRoutes from "./routes/reading.routes";
import reportRoutes from "./routes/report.routes";
import {
  errorHandler,
  notFoundHandler,
} from "./middleware/error-handling.middleware";

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use("/api/auth", authRoutes);
app.use("/api/readings", readingRoutes);
app.use("/api/reports", reportRoutes);
app.use(notFoundHandler);
app.use(errorHandler);

export default app;

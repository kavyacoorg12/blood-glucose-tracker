import express from "express";
const app = express();
import { connectDB } from "./src/infrastructure/database/connectDB";
import { appConfig } from "./src/infrastructure/config/config";
import authRoutes from "./src/interface/routes/authRoutes";
import { errorHandler } from "./src/interface/middleware/errorHandling";
import cookieParser from "cookie-parser";
import readingRoutes from'./src/interface/routes/readingRoutes'
import reportRoutes from './src/interface/routes/reportRoutes'

app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoutes)
app.use("/api/readings", readingRoutes);
app.use("/api/reports", reportRoutes);

app.use(errorHandler)


const startServer = async () => {
  try {
    await connectDB();
    app.listen(appConfig.server.port, () =>
      console.log(`Server running on port ${appConfig.server.port}`),
    );
  } catch (error) {
    console.error("Application startup failed:", error);
    process.exit(1);
  }
};

startServer();

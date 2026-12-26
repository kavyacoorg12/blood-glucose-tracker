import app from "./app";
import { appConfig } from "./config/config";
import { connectDB } from "./infrastructure/database/connect-db";

const startServer = async (): Promise<void> => {
  try {
    await connectDB();
    app.listen(appConfig.server.port, () => {
      console.log(`Server running on port ${appConfig.server.port}`);
    });
  } catch (error) {
    console.error("Application startup failed:", error);
    process.exit(1);
  }
};

void startServer();

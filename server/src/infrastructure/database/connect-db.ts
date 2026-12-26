import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../../generated/prisma/client";
import { appConfig } from "../../config/config";

const adapter = new PrismaPg({
  connectionString: appConfig.db.url,
});

export const prisma = new PrismaClient({
  adapter,
});

export const connectDB = async (): Promise<void> => {
  await prisma.$connect();
  console.log("PostgreSQL connected successfully");
};

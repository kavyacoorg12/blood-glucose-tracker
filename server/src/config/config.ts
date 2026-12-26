import dotenv from "dotenv";
dotenv.config();
import type { SignOptions } from "jsonwebtoken";

function required(name: string, value?: string): string {
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export const appConfig = {
  server: {
    port: Number(process.env.PORT) || 3030,
    frontendUrl: required("FRONTEND_URL", process.env.FRONTEND_URL),
  },
  cors: {
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
  },

  jwt: {
    accessTokenSecret: required(
      "ACCESS_TOKEN_SECRET",
      process.env.ACCESS_TOKEN_SECRET,
    ),
    accessTokenExpireTime: required(
      "ACCESS_TOKEN_EXPIRETIME",
      process.env.ACCESS_TOKEN_EXPIRETIME,
    ) as NonNullable<SignOptions["expiresIn"]>,
  },
  cookie: {
    expireDays: Number(
      required("COOKIE_EXPIRE_DAYS", process.env.COOKIE_EXPIRE_DAYS),
    ),
  },

  db: {
    url: required("DATABASE_URL", process.env.DATABASE_URL),
  },
};

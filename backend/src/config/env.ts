// backend/src/config/env.ts
import dotenv from "dotenv";
dotenv.config();

export const env = {
  PORT: Number(process.env.PORT || 4000),
  JWT_SECRET: process.env.JWT_SECRET || "dev-secret-change-me",
  DATABASE_URL: process.env.DATABASE_URL || "",
};
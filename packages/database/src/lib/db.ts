import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import dotenv from "dotenv";

// Resolve .env relative to this package so it loads regardless of the cwd the
// process was started from. dotenv.config() alone only looks in process.cwd().
dotenv.config({ path: new URL("../../.env", import.meta.url).pathname });

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error(
    "DATABASE_URL is not set. Copy packages/database/.env.example to packages/database/.env and fill it in.",
  );
}

export const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString }),
});
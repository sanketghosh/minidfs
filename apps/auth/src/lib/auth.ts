import { betterAuth } from "better-auth";
import { prisma } from "@minidfs/database";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { openAPI } from "better-auth/plugins";

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  emailAndPassword: {
    enabled: true,
    autoSignIn: true,
  },
  advanced: {
    cookiePrefix: "minidfs.cookie",
  },
  session: {
    expiresIn: 60 * 60 * 24 * 7,
  },
  trustedOrigins: [
    "http://localhost:5000",
    "http://localhost:3000",
    "http://localhost:5173",
  ],
  plugins: [openAPI()],
});

export type Auth = typeof auth;

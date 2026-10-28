import type { authClient } from "@/lib/auth-client";

type SessionResponse = Awaited<
  ReturnType<typeof authClient.getSession>
>["data"];

export type SessionType = NonNullable<SessionResponse>["session"];
export type LoggedInUserType = NonNullable<SessionResponse>["user"];

export type AuthErrorType = {
  code?: string | undefined;
  message?: string | undefined;
  status: number;
  statusText: string;
} | null;

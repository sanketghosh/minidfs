// Packages
import {
  IconClock,
  IconDeviceDesktop,
  IconGlobe,
  IconLayersLinked,
  IconLoader,
  IconShieldCheck,
  IconTrashFilled,
} from "@tabler/icons-react";

// Local Modules
import { parseUserAgent } from "@/pages/profile/helpers/parse-user-agent";
import { useRevokeSessionAction } from "@/pages/profile/actions/use-revoke-session-action";

// Components
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";

interface SessionItem {
  id: string;
  token: string;
  userId: string;
  expiresAt: Date;
  createdAt: Date;
  ipAddress?: string | null;
  userAgent?: string | null;
}

interface ActiveSessionsListProps {
  sessions: SessionItem[];
  currentToken: string;
}

function RevokeSingleSessionButton({ token }: { token: string }) {
  const revokeSession = useRevokeSessionAction();

  async function handleRevoke() {
    try {
      const result = await revokeSession.mutateAsync({ token });

      toast.add({
        title: "SUCCESS!",
        description: result.message || "The session has been terminated.",
      });
    } catch (error) {
      toast.add({
        title: "FAILED",
        description:
          error instanceof Error ? error.message : "Unable to revoke session.",
      });
    }
  }

  return (
    <Button
      variant="outline"
      size="sm"
      className="text-destructive hover:bg-destructive/10 hover:text-destructive"
      onClick={handleRevoke}
      disabled={revokeSession.isPending}
    >
      {revokeSession.isPending ? (
        <IconLoader className="h-3.5 w-3.5 animate-spin" />
      ) : (
        <IconTrashFilled className="h-3.5 w-3.5" />
      )}
      Revoke
    </Button>
  );
}

export default RevokeSingleSessionButton;

export function ActiveSessionsList({
  sessions,
  currentToken,
}: ActiveSessionsListProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between space-y-0">
        <div>
          <CardTitle className="flex items-center gap-2 text-lg">
            <IconLayersLinked className="text-primary h-5 w-5" />
            Active Sessions
          </CardTitle>

          <CardDescription>
            Manage devices currently signed into your account.
          </CardDescription>
        </div>
      </CardHeader>

      <CardContent>
        {sessions.length === 0 ? (
          <p className="text-muted-foreground py-4 text-center text-sm">
            No active sessions found.
          </p>
        ) : (
          <div className="space-y-3">
            {sessions.map((session) => {
              const isCurrent = session.token === currentToken;
              const deviceName = parseUserAgent(session.userAgent);

              const createdDate = new Date(
                session.createdAt,
              ).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              });

              return (
                <div
                  key={session.id}
                  className={`flex flex-col justify-between gap-4 rounded-xl border p-4 transition-colors sm:flex-row sm:items-center ${
                    isCurrent
                      ? "border-primary/30 bg-primary/5"
                      : "bg-card hover:bg-muted/30"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="bg-muted text-muted-foreground mt-0.5 rounded-lg p-2">
                      <IconDeviceDesktop className="h-4 w-4" />
                    </div>

                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-medium">
                          {deviceName}
                        </span>

                        {isCurrent && (
                          <Badge variant="outline" className="gap-1">
                            <IconShieldCheck className="h-3 w-3" />
                            Current Session
                          </Badge>
                        )}
                      </div>

                      <div className="text-muted-foreground flex flex-wrap items-center gap-3 text-xs">
                        {session.ipAddress && (
                          <span className="flex items-center gap-1">
                            <IconGlobe className="h-3 w-3" />
                            {session.ipAddress}
                          </span>
                        )}

                        <span className="flex items-center gap-1">
                          <IconClock className="h-3 w-3" />
                          Created: {createdDate}
                        </span>
                      </div>
                    </div>
                  </div>

                  {!isCurrent && (
                    <div className="self-end sm:self-center">
                      <RevokeSingleSessionButton token={session.token} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

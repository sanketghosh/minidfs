// Packages
import {
  IconInfoOctagon,
  IconShieldCheck,
  IconAlertCircle,
  IconMail,
  IconClock,
  IconFingerprint,
} from "@tabler/icons-react";

// Components
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { UpdateEmailForm } from "@/pages/profile/components/update-email-form";

interface AccountInfoCardProps {
  user: {
    id: string;
    email: string;
    emailVerified: boolean;
    createdAt: Date;
    updatedAt: Date;
  };
}

export function AccountInfoCard({ user }: AccountInfoCardProps) {
  const createdDate = new Date(user.createdAt).toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  const updatedDate = new Date(user.updatedAt).toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-sans">
          <IconInfoOctagon className="text-primary h-5 w-5" /> Account
          Information
        </CardTitle>
        <CardDescription>
          Detailed specifications and credentials of your system account.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
          <div className="bg-muted/40 space-y-1 rounded-lg border p-3">
            <div className="text-muted-foreground flex items-center gap-1.5 text-xs font-medium">
              <IconFingerprint className="h-3.5 w-3.5" /> Account ID
            </div>
            <p className="font-mono text-xs break-all">{user.id}</p>
          </div>

          <div className="bg-muted/40 space-y-1 rounded-lg border p-3">
            <div className="text-muted-foreground flex items-center gap-1.5 text-xs font-medium">
              <IconMail className="h-3.5 w-3.5" /> Email Verification
            </div>
            <div className="pt-0.5">
              {user.emailVerified ? (
                <Badge variant="default" className="gap-1">
                  <IconShieldCheck className="h-3 w-3" /> Verified
                </Badge>
              ) : (
                <Badge variant="outline" className="gap-1">
                  <IconAlertCircle className="h-3 w-3" /> Pending Verification
                </Badge>
              )}
            </div>
          </div>

          <div className="bg-muted/40 space-y-1 rounded-lg border p-3">
            <div className="text-muted-foreground flex items-center gap-1.5 text-xs font-medium">
              <IconClock className="h-3.5 w-3.5" /> Created At
            </div>
            <p className="text-xs">{createdDate}</p>
          </div>

          <div className="bg-muted/40 space-y-1 rounded-lg border p-3">
            <div className="text-muted-foreground flex items-center gap-1.5 text-xs font-medium">
              <IconClock className="h-3.5 w-3.5" /> Last Updated
            </div>
            <p className="text-xs">{updatedDate}</p>
          </div>
        </div>

        <Separator />

        <div className="space-y-4">
          <h4 className="text-sm font-semibold">Change Account Email</h4>
          <p className="text-muted-foreground text-xs">
            Current Email:{" "}
            <span className="text-foreground font-medium">{user.email}</span>
          </p>
          <UpdateEmailForm />
        </div>
      </CardContent>
    </Card>
  );
}

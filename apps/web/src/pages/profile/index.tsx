// components
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// packages
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { IconLogout } from "@tabler/icons-react";

// local modules
import { authClient } from "@/lib/auth-client";
import { useSessionStore } from "@/hooks/use-session-store";

export default function Profile() {
  const { user_data } = useSessionStore();
  const navigate = useNavigate();

  async function handleSignOut() {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          toast.success("You have been signed out.");
          setTimeout(() => {
            navigate("/auth/sign-in");
          }, 1000);
        },
        onError: () => {
          toast.error("Failed to sign out.");
        },
      },
    });
  }

  return (
    <div className="mx-auto max-w-4xl">
      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
          <CardDescription>
            Check your personal info and change if needed.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <h2 className="text-xl">{user_data?.name}</h2>
          <p>{user_data?.email}</p>
        </CardContent>
        <CardFooter>
          <Button variant={"destructive"} onClick={handleSignOut}>
            Sign Out <IconLogout className="size-5" />
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}

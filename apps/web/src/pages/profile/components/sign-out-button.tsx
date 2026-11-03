// Components
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

// Local Modules
import { authClient } from "@/lib/auth-client";

// Packages
import { useNavigate } from "react-router-dom";
import { IconLogout } from "@tabler/icons-react";

export default function SignOutButton() {
  const navigate = useNavigate();

  async function handleSignOut() {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          toast.add({
            title: "SUCCESS!",
            description: "You have been signed out.",
          });
          setTimeout(() => {
            navigate("/auth/sign-in");
          }, 1000);
        },
        onError: () => {
          toast.add({
            title: "ERROR",
            description: "Failed to sign out.",
          });
        },
      },
    });
  }

  return (
    <Button onClick={handleSignOut} variant="destructive">
      <IconLogout className="h-4 w-4" />
      Sign Out
    </Button>
  );
}

// Packages
import { Link } from "react-router-dom";
import { IconChevronRight } from "@tabler/icons-react";

// Local Modules
import { useSessionStore } from "@/hooks/use-session-store";

// Components
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function NavUser({
  user,
}: {
  user: {
    name: string;
    email: string;
    avatar: string;
  };
}) {
  const { user_data } = useSessionStore();

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton
          size="lg"
          variant="outline"
          className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
          render={
            <Link to={"/profile"}>
              <Avatar className="h-8 w-8 rounded-lg">
                <AvatarImage src={user_data?.name} alt={user_data?.name} />
                <AvatarFallback className="rounded-sm">CN</AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">{user_data?.name}</span>
                <span className="truncate text-xs">{user_data?.email}</span>
              </div>
              <IconChevronRight className="ml-auto size-4" />
            </Link>
          }
        ></SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}

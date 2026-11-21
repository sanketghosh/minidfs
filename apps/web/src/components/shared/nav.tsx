// Packages
import * as React from "react";
import { Link } from "react-router-dom";
import { IconCloudUp, IconLayout } from "@tabler/icons-react";

// Components
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

// Nav Links
const nav = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: IconLayout,
  },
  {
    title: "Upload",
    url: "/upload",
    icon: IconCloudUp,
  },
];

export function Nav({
  ...props
}: {} & React.ComponentPropsWithoutRef<typeof SidebarGroup>) {
  return (
    <SidebarGroup {...props}>
      <SidebarGroupLabel>Platform</SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarMenu className="space-y-1">
          {nav.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                size="default"
                tooltip={item.title}
                render={
                  <Link to={item.url}>
                    <item.icon />
                    <span>{item.title}</span>
                  </Link>
                }
              ></SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}

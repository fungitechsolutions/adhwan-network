"use client";

import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { CustomTrigger } from "@/components/custom-trigger";
import { HandshakeIcon, SquaresFourIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export type SidebarNavItem = {
  title: string;
  url: string;
  icon: React.ReactNode;
};

const navItems: SidebarNavItem[] = [
  {
    title: "Dashboard",
    url: "/admin",
    icon: <SquaresFourIcon />,
  },
  {
    title: "Sponsorships",
    url: "/admin/sponsorships",
    icon: <HandshakeIcon />,
  },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar collapsible="offcanvas" variant="sidebar">
      <SidebarHeader className="flex-row items-center justify-between">
        <Button
          variant="ghost"
          render={<Link href="/admin" />}
          nativeButton={false}
        >
          <span className="font-medium text-xl">Adhwan Network</span>
        </Button>
        <CustomTrigger place="sidebar" />
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="group-data-[collapsible=icon]:pointer-events-none">
            Admin
          </SidebarGroupLabel>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton
                  isActive={pathname === item.url}
                  tooltip={item.title}
                  render={<Link href={item.url} />}
                >
                  {item.icon}
                  <span>{item.title}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}

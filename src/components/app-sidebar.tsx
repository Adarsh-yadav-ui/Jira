"use client";

import * as React from "react";
import {
  BookOpen,
  Frame,
  Map,
  PieChart,
  Settings2,
  LayoutDashboard,
  CheckCircle,
  Settings,
} from "lucide-react";

import { NavMain } from "@/components/nav-main";
import { NavProjects } from "@/components/nav-projects";
import { NavUser } from "@/components/nav-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";
import { WorkspaceSwitcher } from "./workspace-switcher";
import { usePathname } from "next/navigation";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Id } from "../../convex/_generated/dataModel";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const isActive = usePathname();
  const currentUser = useQuery(api.users.current);
  const workspaceId = useQuery(
    api.workspaces.getWorkspacesForUser,
    currentUser?._id ? { currentUser: currentUser._id } : "skip"
  );
  const projects = useQuery(
    api.projects.getProjectsForWorkspace,
    workspaceId?.[0] ? { workspaceId: workspaceId[0]._id } : "skip"
  );

  const data = {
    navMain: [
      {
        title: "Dashboard",
        url: "/dashboard",
        icon: LayoutDashboard,
        isActive: isActive === "/dashboard",
      },
      {
        title: "My tasks",
        url: "/dashboard/tasks",
        icon: CheckCircle,
        isActive: isActive === "/dashboard/tasks",
      },
      {
        title: "Settings",
        url: "/dashboard/settings",
        icon: Settings,
        isActive: isActive === "/dashboard/settings",
      },
    ],
    projects: projects?.map((project: { name: string; _id: Id<"projects"> }) => ({
      name: project.name,
      url: `/dashboard/projects/${project._id}`,
      icon: Frame,
      id: project._id,
    })) ?? [],
  };
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <SidebarGroupLabel>WORKSPACE</SidebarGroupLabel>
        <WorkspaceSwitcher />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavProjects projects={data.projects} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
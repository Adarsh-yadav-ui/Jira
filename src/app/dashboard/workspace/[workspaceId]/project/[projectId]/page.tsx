"use client";

import { useQuery } from "convex/react";
import { api } from "../../../../../../../convex/_generated/api";
import { Id } from "../../../../../../../convex/_generated/dataModel";
import { usePathname } from "next/navigation";
import { KanbanBoard } from "@/components/kanban-board";
import { FolderKanban, Calendar, CheckSquare } from "lucide-react";

const ProjectPage = () => {
  const pathname = usePathname();
  const parts = pathname.split("/");
  const workspaceId = parts[3] as Id<"workspaces">;
  const projectId = parts[5] as Id<"projects">;

  const project = useQuery(
    api.projects.getProjectById,
    projectId ? { id: projectId } : "skip"
  );

  const workspace = useQuery(
    api.workspaces.getWorkspaceById,
    workspaceId ? { id: workspaceId } : "skip"
  );

  const projectsForWorkspace = useQuery(
    api.projects.getProjectsForWorkspace,
    workspaceId ? { workspaceId } : "skip"
  );

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  if (!project || !workspace || !projectsForWorkspace) {
    return <div>Loading...</div>;
  }

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">{project.name}</h1>
      <div className="flex gap-6 mt-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <CheckSquare className="h-4 w-4 text-black fill-emerald-200" />
          <span>{project.tasks?.length || 0} Tasks </span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <FolderKanban className="h-4 w-4 text-black fill-amber-500" />
          <span>{projectsForWorkspace.length} Projects</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4 text-black fill-blue-200" />
          <span>Created {formatDate(workspace._creationTime)}</span>
        </div>
      </div>
      <KanbanBoard projectId={projectId} workspaceId={workspaceId} />
    </div>
  );
};

export default ProjectPage;

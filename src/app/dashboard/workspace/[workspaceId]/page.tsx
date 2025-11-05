"use client";

import { useQuery } from "convex/react";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { api } from "../../../../../convex/_generated/api";
import { usePathname } from "next/navigation";
import { Id } from "../../../../../convex/_generated/dataModel";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  FolderKanban,
  Plus,
  Calendar,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { formatDate } from "@/hooks/use-format-date";
import { ProjectForm } from "@/components/project-form";

const page = () => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const pathname = usePathname();
  const workspaceId = pathname.split("/dashboard/workspace/")[1];

  const isValidId = workspaceId && workspaceId.trim() !== "";

  const workspace = useQuery(
    api.workspaces.getWorkspaceById,
    isValidId ? { id: workspaceId as Id<"workspaces"> } : "skip"
  );

  const projectsForWorkspace = useQuery(
    api.projects.getProjectsForWorkspace,
    isValidId ? { workspaceId: workspaceId as Id<"workspaces"> } : "skip"
  );

  if (!isValidId) {
    return (
      <div className="container mx-auto px-4 py-16">
        <Card className="max-w-md mx-auto border-destructive">
          <CardContent className="pt-6 flex flex-col items-center text-center">
            <AlertCircle className="h-12 w-12 text-destructive mb-4" />
            <h2 className="text-xl font-semibold mb-2">Invalid Workspace ID</h2>
            <p className="text-muted-foreground mb-4">
              The workspace ID in the URL is not valid.
            </p>
            <Button asChild>
              <Link href="/dashboard">Back to Dashboard</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!projectsForWorkspace || !workspace) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
            <p className="text-muted-foreground">Loading workspace...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Workspace Header */}
      <div className="mb-8">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-4xl font-bold mb-2">{workspace.name}</h1>
            <p className="text-muted-foreground text-lg">
              {workspace.description || "No description"}
            </p>
          </div>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button size="lg">
                <Plus className="h-5 w-5 mr-2" />
                New Project
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create a new project</DialogTitle>
                <DialogDescription>
                  Add a new project to your workspace
                </DialogDescription>
              </DialogHeader>
              <ProjectForm
                workspaceId={workspaceId as Id<"workspaces">}
                onSuccess={() => setDialogOpen(false)}
                onCancel={() => setDialogOpen(false)}
              />
            </DialogContent>
          </Dialog>
        </div>

        {/* Workspace Stats */}
        <div className="flex gap-6 mt-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <FolderKanban className="h-4 w-4" />
            <span>{projectsForWorkspace.length} Projects</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>Created {formatDate(workspace._creationTime)}</span>
          </div>
        </div>
      </div>

      {/* Projects Section */}
      <div>
        <h2 className="text-2xl font-semibold mb-6">Projects</h2>

        {projectsForWorkspace.length === 0 ? (
          <Card className="py-16">
            <CardContent className="flex flex-col items-center justify-center text-center">
              <FolderKanban className="h-20 w-20 text-muted-foreground mb-4" />
              <h3 className="text-2xl font-semibold mb-2">No projects yet</h3>
              <p className="text-muted-foreground mb-6 max-w-md">
                Get started by creating your first project in this workspace.
                Projects help you organize your work and collaborate with your
                team.
              </p>
              <Button size="lg" onClick={() => setDialogOpen(true)}>
                <Plus className="h-5 w-5 mr-2" />
                Create First Project
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projectsForWorkspace.map((project) => (
              <Card
                key={project._id}
                className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer border-2 hover:border-primary/50"
              >
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <FolderKanban className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors line-clamp-1">
                    {project.name}
                  </CardTitle>
                  <CardDescription className="line-clamp-2 min-h-[2.5rem]">
                    {project.description || "No description provided"}
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>Created {formatDate(project._creationTime)}</span>
                  </div>
                </CardContent>

                <div className="px-6 pb-4 pt-2 border-t">
                  <Button
                    asChild
                    variant="ghost"
                    className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                  >
                    <Link
                      href={`/dashboard/workspace/${workspaceId}/project/${project._id}`}
                      className="flex items-center justify-center gap-2"
                    >
                      Open Project
                      <span className="group-hover:translate-x-1 transition-transform">
                        →
                      </span>
                    </Link>
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default page;
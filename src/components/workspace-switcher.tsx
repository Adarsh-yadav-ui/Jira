"use client";

import * as React from "react";
import { ChevronsUpDown, Plus, Origami } from "lucide-react";
import { useQuery, useMutation } from "convex/react";

import { api } from "../../convex/_generated/api";
import { useAuth } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import Link from "next/link";
import { useParams } from "next/navigation";

function CreateWorkspaceDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const createWorkspace = useMutation(api.workspaces.createWorkspace);
  const [loading, setLoading] = React.useState(false);
  const [name, setName] = React.useState("");
  const [description, setDescription] = React.useState("");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;

    try {
      setLoading(true);
      await createWorkspace({ name, description });
      onOpenChange(false);
      setName("");
      setDescription("");
    } catch (error) {
      console.error("Failed to create workspace:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create Workspace</DialogTitle>
          <DialogDescription>
            Create a new workspace to organize your projects and tasks.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="space-y-4">
            <div className="space-y-2">
              <Input
                id="name"
                placeholder="Workspace name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={loading}
              />
            </div>
            <div className="space-y-2">
              <Textarea
                id="description"
                placeholder="Workspace description (optional)"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                disabled={loading}
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={!name || loading}>
              {loading ? "Creating..." : "Create Workspace"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function WorkspaceSwitcher() {
  const { isMobile } = useSidebar();
  const { isSignedIn } = useAuth();
  const [showCreateDialog, setShowCreateDialog] = React.useState(false);
  const currentuser = useQuery(api.users.current);
  const params = useParams();

  // Get current workspace ID from URL
  const currentWorkspaceId = params?.workspaceId as string | undefined;

  // Fetch workspaces only on client side
  const workspaces = useQuery(
    api.workspaces.getWorkspacesForUser,
    currentuser?._id ? { currentUser: currentuser._id } : "skip"
  );

  const currentWorkspace = React.useMemo(() => {
    if (!workspaces || !currentWorkspaceId) return workspaces?.[0] ?? null;
    return (
      workspaces.find((w) => w._id === currentWorkspaceId) ?? workspaces[0]
    );
  }, [workspaces, currentWorkspaceId]);

  // Don't show workspace switcher if not signed in
  if (!isSignedIn) {
    return null;
  }

  // Loading state
  if (workspaces === undefined) {
    return (
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton size="lg" className="gap-2 p-2">
            <div className="flex size-6 items-center justify-center rounded-md border bg-transparent animate-pulse">
              <Origami className="size-4 opacity-50" />
            </div>
            <div className="flex-1 h-4 bg-muted animate-pulse rounded" />
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    );
  }

  // No workspaces yet
  if (!currentWorkspace || workspaces.length === 0) {
    return (
      <>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              size="lg"
              className="gap-2 p-2 hover:bg-accent hover:text-accent-foreground"
              onClick={() => setShowCreateDialog(true)}
            >
              <div className="flex size-6 items-center justify-center rounded-md border bg-transparent">
                <Plus className="size-4" />
              </div>
              <div className="text-muted-foreground font-medium">
                Create Workspace
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>

        <CreateWorkspaceDialog
          open={showCreateDialog}
          onOpenChange={setShowCreateDialog}
        />
      </>
    );
  }

  return (
    <>
      <SidebarMenu>
        <SidebarMenuItem>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <SidebarMenuButton
                size="lg"
                className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
              >
                <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                  <Origami className="size-4" />
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-medium">Workspaces</span>
                </div>
                <ChevronsUpDown className="ml-auto" />
              </SidebarMenuButton>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg"
              align="start"
              side={isMobile ? "bottom" : "right"}
              sideOffset={4}
            >
              <DropdownMenuLabel className="text-muted-foreground text-xs flex items-center justify-between">
                Workspaces
                <span className="text-xs font-normal">
                  {workspaces.length} workspace
                  {workspaces.length !== 1 ? "s" : ""}
                </span>
              </DropdownMenuLabel>
              {workspaces.map((workspace, index) => (
                <DropdownMenuItem
                  key={workspace._id}
                  className="gap-2 p-2"
                  asChild
                >
                  <Link href={`/dashboard/workspace/${workspace._id}`}>
                    <div
                      className={`flex size-6 items-center justify-center rounded-md border ${
                        workspace._id === currentWorkspaceId
                          ? "bg-primary border-primary"
                          : ""
                      }`}
                    >
                      <Origami
                        className={`size-3.5 shrink-0 ${
                          workspace._id === currentWorkspaceId
                            ? "text-primary-foreground"
                            : ""
                        }`}
                      />
                    </div>
                    <span className="flex-1 truncate">{workspace.name}</span>
                    {workspace._id === currentWorkspaceId && (
                      <span className="text-xs text-muted-foreground ml-2">
                        Current
                      </span>
                    )}
                    <DropdownMenuShortcut>⌘{index + 1}</DropdownMenuShortcut>
                  </Link>
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="gap-2 p-2 cursor-pointer"
                onSelect={() => setShowCreateDialog(true)}
              >
                <div className="flex size-6 items-center justify-center rounded-md border bg-transparent">
                  <Plus className="size-4" />
                </div>
                <div className="text-muted-foreground font-medium">
                  Create Workspace
                </div>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarMenuItem>
      </SidebarMenu>

      <CreateWorkspaceDialog
        open={showCreateDialog}
        onOpenChange={setShowCreateDialog}
      />
    </>
  );
}
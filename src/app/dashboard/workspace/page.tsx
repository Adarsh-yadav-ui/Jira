"use client";

import { useQuery } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { formatDate } from "@/hooks/use-format-date";
import { ArrowRight, Calendar, Folder, Users } from "lucide-react";

export default function page() {
  const currentUser = useQuery(api.users.current);
  const workspaces = useQuery(
    api.workspaces.getWorkspacesForUser,
    currentUser?._id ? { currentUser: currentUser._id } : "skip"
  );

  if (!workspaces) {
    return (
      <main className="container mx-auto px-4 py-8">
        <p className="text-2xl font-semibold mb-6">Your Workspaces</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader className="space-y-2">
                <div className="h-6 bg-gray-200 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded w-full"></div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </main>
    );
  }

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Your Workspaces</h1>
        <p className="text-muted-foreground">
          Manage and access all your workspaces in one place
        </p>
      </div>

      {workspaces.length === 0 ? (
        <Card className="py-12">
          <CardContent className="flex flex-col items-center justify-center text-center">
            <Folder className="h-16 w-16 text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold mb-2">No workspaces yet</h3>
            <p className="text-muted-foreground mb-4">
              Create your first workspace to get started
            </p>
            <Button asChild>
              <Link href="/dashboard/workspace/new">Create Workspace</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {workspaces.map((workspace) => (
            <Card
              key={workspace._id}
              className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer border-2 hover:border-primary/50"
            >
              <CardHeader className="space-y-3">
                <div className="flex items-start justify-between">
                  <div className="p-2 bg-primary/10 rounded-lg w-fit">
                    <Folder className="h-6 w-6 text-primary" />
                  </div>
                  <span className="text-xs font-medium px-2 py-1 bg-secondary rounded-full">
                    Active
                  </span>
                </div>
                <div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors line-clamp-1">
                    {workspace.name}
                  </CardTitle>
                  <CardDescription className="mt-2 line-clamp-2 min-h-[2.5rem]">
                    {workspace.description || "No description provided"}
                  </CardDescription>
                </div>
              </CardHeader>

              <CardContent className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>Created on {formatDate(workspace._creationTime)}</span>
                </div>
                {/* You can add more metadata here */}
                {/* <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users className="h-4 w-4" />
                  <span>5 members</span>
                </div> */}
              </CardContent>

              <CardFooter className="pt-4 border-t">
                <Button
                  asChild
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                  variant="ghost"
                >
                  <Link
                    href={`/dashboard/workspace/${workspace._id}`}
                    className="flex items-center justify-center gap-2"
                  >
                    Open Workspace
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </main>
  );
}
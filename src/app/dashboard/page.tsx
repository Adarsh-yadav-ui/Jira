"use client";

import { api } from "../../../convex/_generated/api";
import { Id } from "../../../convex/_generated/dataModel";
import { useQuery } from "convex/react";
import UserStored from "@/components/UserStored";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";

const Dashboard = () => {
  const currentUser = useQuery(api.users.current);
  const workspaces = useQuery(api.workspace.getAllWorkspaces);
  const tasks = useQuery(api.tasks.getUserTasks, {
    ownerId: currentUser?._id as Id<"users">,
  });

  if (!currentUser) return null;

  return (
    <div className="flex flex-col space-y-4 p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Workspaces Section */}
        <Card className="p-4">
          <h2 className="text-2xl font-bold mb-4">Your Workspaces</h2>
          <ScrollArea className="h-[300px]">
            <div className="space-y-2">
              {workspaces?.map((workspace) => (
                <Card
                  key={workspace._id}
                  className="p-3 hover:bg-muted/50 cursor-pointer"
                >
                  <h3 className="font-semibold">{workspace.name}</h3>
                  {workspace.description && (
                    <p className="text-sm text-muted-foreground">
                      {workspace.description}
                    </p>
                  )}
                </Card>
              ))}
            </div>
          </ScrollArea>
        </Card>

        {/* Tasks Section */}
        <Card className="p-4">
          <h2 className="text-2xl font-bold mb-4">Your Tasks</h2>
          <ScrollArea className="h-[300px]">
            <div className="space-y-2">
              {tasks?.map((task) => (
                <Card
                  key={task._id}
                  className="p-3 hover:bg-muted/50 cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold">{task.title}</h3>
                    <span
                      className={`px-2 py-1 rounded-full text-xs
                      ${
                        task.priority === "HIGH"
                          ? "bg-red-100 text-red-800"
                          : task.priority === "MEDIUM"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-green-100 text-green-800"
                      }`}
                    >
                      {task.priority}
                    </span>
                  </div>
                  {task.description && (
                    <p className="text-sm text-muted-foreground mt-1">
                      {task.description}
                    </p>
                  )}
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs text-muted-foreground">
                      Status: {task.status}
                    </span>
                    {task.dueDate && (
                      <span className="text-xs text-muted-foreground">
                        Due: {new Date(task.dueDate).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          </ScrollArea>
        </Card>
      </div>

      <UserStored />
    </div>
  );
};

export default Dashboard;

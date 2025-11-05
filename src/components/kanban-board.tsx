"use client";

import { useMemo, useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Id } from "../../convex/_generated/dataModel";
import { Plus, Clock } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader } from "./ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { TaskForm } from "./task-form";
import { Badge } from "./ui/badge";
import { formatDate } from "@/hooks/use-format-date";
import {
  DragDropContext,
  Droppable,
  Draggable,
  DropResult,
} from "@hello-pangea/dnd";

const statuses = ["To Do", "In Progress", "In Review", "Done"];

export function KanbanBoard({
  projectId,
  workspaceId,
}: {
  projectId: Id<"projects">;
  workspaceId: Id<"workspaces">;
}) {
  const tasks = useQuery(api.tasks.getTasksForProject, { projectId });
  const updateTask = useMutation(api.tasks.updateTask);
  const [dialogOpen, setDialogOpen] = useState(false);

  const tasksByStatus = useMemo(() => {
    const grouped: { [key: string]: any[] } = {};
    statuses.forEach((status) => (grouped[status] = []));
    tasks?.forEach((task) => {
      if (task.status in grouped) {
        grouped[task.status].push(task);
      }
    });
    return grouped;
  }, [tasks]);

  const onDragEnd = (result: DropResult) => {
    const { destination, source, draggableId } = result;

    if (!destination) {
      return;
    }

    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    const newStatus = destination.droppableId;
    updateTask({ id: draggableId as Id<"tasks">, status: newStatus });
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="flex gap-4 p-4">
        {statuses.map((status) => (
          <Droppable droppableId={status} key={status}>
            {(provided, snapshot) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
                className={`flex-1 ${
                  snapshot.isDraggingOver ? "bg-gray-200 dark:bg-gray-700" : ""
                }`}
              >
                <h2 className="text-lg font-semibold mb-2">{status}</h2>
                <div className="bg-gray-100 dark:bg-gray-800 p-2 rounded-lg min-h-[500px]">
                  {tasksByStatus[status]?.map((task, index) => (
                    <Draggable
                      key={task._id}
                      draggableId={task._id}
                      index={index}
                    >
                      {(provided, snapshot) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          className={`mb-2 ${
                            snapshot.isDragging ? "shadow-lg" : ""
                          }`}
                        >
                          <Card>
                            <CardHeader className="p-2 flex-row items-center justify-between">
                              <h3 className="font-semibold">{task.title}</h3>
                            </CardHeader>
                            <CardContent className="p-2">
                              <p className="text-sm text-muted-foreground">
                                {task.description}
                              </p>
                              <div className="flex items-center justify-between mt-2">
                                <div className="flex items-center gap-2">
                                  {task.dueDate && (
                                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                      <Clock className="h-3 w-3" />
                                      {formatDate(task.dueDate)}
                                    </div>
                                  )}
                                </div>
                                <div className="flex gap-1">
                                  {task.label && <Badge>{task.label}</Badge>}
                                  {task.tags?.map((tag: string) => (
                                    <Badge key={tag} variant="secondary">
                                      {tag}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                  <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                    <DialogTrigger asChild>
                      <Button variant="ghost" className="w-full mt-2">
                        <Plus className="h-4 w-4 mr-2" />
                        Add Task
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Create a new task</DialogTitle>
                      </DialogHeader>
                      <TaskForm
                        projectId={projectId}
                        workspaceId={workspaceId}
                        onSuccess={() => setDialogOpen(false)}
                      />
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
            )}
          </Droppable>
        ))}
      </div>
    </DragDropContext>
  );
}
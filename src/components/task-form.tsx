"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Id } from "../../convex/_generated/dataModel";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { DatePicker } from "./ui/date-picker";
import { Label } from "./ui/label";

interface TaskFormProps {
  projectId: Id<"projects">;
  workspaceId: Id<"workspaces">;
  onSuccess?: () => void;
}

export function TaskForm({ projectId, workspaceId, onSuccess }: TaskFormProps) {
  const createTask = useMutation(api.tasks.createTask);
  const [isLoading, setIsLoading] = React.useState(false);
  const [dueDate, setDueDate] = React.useState<Date | undefined>();

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const status = formData.get("status") as string;
    const priority = formData.get("priority") as string;
    const label = formData.get("label") as string;
    const tags = (formData.get("tags") as string)
      .split(",")
      .map((tag) => tag.trim());

    if (!title) return;

    try {
      setIsLoading(true);
      await createTask({
        title,
        description,
        status,
        priority,
        projectId,
        workspaceId,
        completed: false,
        dueDate: dueDate ? dueDate.getTime() : undefined,
        label,
        tags,
      });
      form.reset();
      onSuccess?.();
    } catch (error) {
      console.error("Failed to create task:", error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <Input
        id="title"
        name="title"
        placeholder="Task title"
        required
        disabled={isLoading}
      />
      <Textarea
        id="description"
        name="description"
        placeholder="Task description (optional)"
        disabled={isLoading}
      />
      <div className="grid grid-cols-2 gap-4">
        <Select name="status" defaultValue="To Do">
          <SelectTrigger>
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="To Do">To Do</SelectItem>
            <SelectItem value="In Progress">In Progress</SelectItem>
            <SelectItem value="In Review">In Review</SelectItem>
            <SelectItem value="Done">Done</SelectItem>
          </SelectContent>
        </Select>
        <Select name="priority" defaultValue="Medium">
          <SelectTrigger>
            <SelectValue placeholder="Priority" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Low">Low</SelectItem>
            <SelectItem value="Medium">Medium</SelectItem>
            <SelectItem value="High">High</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="label">Label</Label>
          <Input
            id="label"
            name="label"
            placeholder="Label (e.g., Bug, Feature)"
            disabled={isLoading}
          />
        </div>
        <div>
          <Label htmlFor="tags">Tags</Label>
          <Input
            id="tags"
            name="tags"
            placeholder="Tags (comma-separated)"
            disabled={isLoading}
          />
        </div>
      </div>
      <div>
        <Label>Due Date</Label>
        <DatePicker/>
      </div>
      <div className="flex justify-end gap-3">
        <Button type="submit" disabled={isLoading}>
          {isLoading ? "Creating..." : "Create Task"}
        </Button>
      </div>
    </form>
  );
}

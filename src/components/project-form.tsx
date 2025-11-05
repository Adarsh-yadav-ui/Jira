"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Id } from "../../convex/_generated/dataModel";

interface ProjectFormProps {
  workspaceId: Id<"workspaces">;
  onSuccess?: () => void;
  onCancel?: () => void;
}

export function ProjectForm({
  workspaceId,
  onSuccess,
  onCancel,
}: ProjectFormProps) {
  const createProject = useMutation(api.projects.createProject);
  const [isLoading, setIsLoading] = React.useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    const name = formData.get("name") as string;
    const description = formData.get("description") as string;

    if (!name) return;

    try {
      setIsLoading(true);
      await createProject({ name, description, workspaceId });
      form.reset();
      onSuccess?.();
    } catch (error) {
      console.error("Failed to create project:", error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <Input
        id="name"
        name="name"
        placeholder="Project name"
        required
        disabled={isLoading}
      />
      <Textarea
        id="description"
        name="description"
        placeholder="Project description (optional)"
        disabled={isLoading}
      />
      <div className="flex justify-end gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isLoading}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={isLoading}>
          {isLoading ? "Creating..." : "Create Project"}
        </Button>
      </div>
    </form>
  );
}
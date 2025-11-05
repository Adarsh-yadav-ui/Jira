
import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { getCurrentUserOrThrow } from "./users";

export const createTask = mutation({
  args: {
    title: v.string(),
    description: v.optional(v.string()),
    completed: v.boolean(),
    status: v.string(),
    priority: v.string(),
    dueDate: v.optional(v.number()),
    workspaceId: v.id("workspaces"),
    projectId: v.id("projects"),
    label: v.optional(v.string()),
    tags: v.optional(v.array(v.string())),
  },
  handler: async (ctx, args) => {
    const user = await getCurrentUserOrThrow(ctx);
    const project = await ctx.db.get(args.projectId);

    if (!project) {
      throw new Error("Project not found");
    }

    if (project.ownerId !== user._id) {
      throw new Error("You are not the owner of this project");
    }

    const task = await ctx.db.insert("tasks", {
      ...args,
      ownerId: user._id,
      projectId: args.projectId,
    });

    await ctx.db.patch(args.projectId, {
      tasks: [...(project.tasks || []), task],
    });

    return task;
  },
});

export const updateTask = mutation({
  args: {
    id: v.id("tasks"),
    title: v.optional(v.string()),
    description: v.optional(v.string()),
    completed: v.optional(v.boolean()),
    status: v.optional(v.string()),
    priority: v.optional(v.string()),
    dueDate: v.optional(v.number()),
    label: v.optional(v.string()),
    tags: v.optional(v.array(v.string())),
  },
  handler: async (ctx, args) => {
    const user = await getCurrentUserOrThrow(ctx);
    const { id, ...rest } = args;
    const task = await ctx.db.get(id);

    if (!task) {
      throw new Error("Task not found");
    }

    if (task.ownerId !== user._id) {
      throw new Error("You are not the owner of this task");
    }

    return await ctx.db.patch(id, rest);
  },
});

export const deleteTask = mutation({
  args: {
    id: v.id("tasks"),
  },
  handler: async (ctx, args) => {
    const user = await getCurrentUserOrThrow(ctx);
    const task = await ctx.db.get(args.id);

    if (!task) {
      throw new Error("Task not found");
    }

    if (task.ownerId !== user._id) {
      throw new Error("You are not the owner of this task");
    }

    return await ctx.db.delete(args.id);
  },
});

export const getTasksForProject = query({
  args: {
    projectId: v.id("projects"),
  },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("tasks")
      .filter((q) => q.eq(q.field("projectId"), args.projectId))
      .collect();
  },
});

export const getTaskById = query({
  args: {
    id: v.id("tasks"),
  },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

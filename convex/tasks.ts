import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// Mutations
export const createTask = mutation({
  args: {
    title: v.string(),
    description: v.optional(v.string()),
    ownerId: v.id("users"),
    workspaceId: v.id("workspace"),
    status: v.string(),
    priority: v.string(),
    dueDate: v.optional(v.number()),
  },
  async handler(ctx, args) {
    const task = await ctx.db.insert("tasks", {
      ...args,
      completed: false,
    });

    // Add task to workspace
    await ctx.db
      .query("workspace")
      .filter((q) => q.eq(q.field("_id"), args.workspaceId));
    return task;
  },
});

export const updateTask = mutation({
  args: {
    id: v.id("tasks"),
    title: v.optional(v.string()),
    description: v.optional(v.string()),
    status: v.optional(v.string()),
    priority: v.optional(v.string()),
    dueDate: v.optional(v.number()),
    completed: v.optional(v.boolean()),
  },
  async handler(ctx, args) {
    const { id, ...rest } = args;
    const task = await ctx.db.patch(id, rest);
    return task;
  },
});

export const deleteTask = mutation({
  args: {
    id: v.id("tasks"),
    workspaceId: v.id("workspace"),
  },
  async handler(ctx, args) {
    // Remove task from workspace
    const workspace = await ctx.db.get(args.workspaceId);
    if (workspace && workspace.tasks) {
      await ctx.db.patch(args.workspaceId, {
        tasks: workspace.tasks.filter((taskId) => taskId !== args.id),
      });
    }

    // Delete all issues associated with this task
    await ctx.db
      .query("issues")
      .filter((q) => q.eq(q.field("taskId"), args.id))
      .collect()
      .then((issues) => {
        issues.forEach((issue) => ctx.db.delete(issue._id));
      });

    // Delete the task
    await ctx.db.delete(args.id);
  },
});

// Queries
export const getTask = query({
  args: {
    id: v.id("tasks"),
  },
  async handler(ctx, args) {
    const task = await ctx.db.get(args.id);
    return task;
  },
});

export const getWorkspaceTasks = query({
  args: {
    workspaceId: v.id("workspace"),
  },
  async handler(ctx, args) {
    const tasks = await ctx.db
      .query("tasks")
      .filter((q) => q.eq(q.field("workspaceId"), args.workspaceId))
      .collect();
    return tasks;
  },
});

export const getUserTasks = query({
  args: {
    ownerId: v.id("users"),
  },
  async handler(ctx, args) {
    const tasks = await ctx.db
      .query("tasks")
      .filter((q) => q.eq(q.field("ownerId"), args.ownerId))
      .collect();
    return tasks;
  },
});

export const getTasksByStatus = query({
  args: {
    workspaceId: v.id("workspace"),
    status: v.string(),
  },
  async handler(ctx, args) {
    const tasks = await ctx.db
      .query("tasks")
      .filter((q) =>
        q.and(
          q.eq(q.field("workspaceId"), args.workspaceId),
          q.eq(q.field("status"), args.status)
        )
      )
      .collect();
    return tasks;
  },
});

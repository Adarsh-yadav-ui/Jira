import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// Mutations
export const createWorkspace = mutation({
  args: {
    name: v.string(),
    description: v.optional(v.string()),
    ownerId: v.id("users"),
  },
  async handler(ctx, args) {
    const workspace = await ctx.db.insert("workspace", {
      ...args,
      tasks: [],
    });
    return workspace;
  },
});

export const updateWorkspace = mutation({
  args: {
    id: v.id("workspace"),
    name: v.string(),
    description: v.optional(v.string()),
  },
  async handler(ctx, args) {
    const { id, ...rest } = args;
    const workspace = await ctx.db.patch(id, rest);
    return workspace;
  },
});

export const deleteWorkspace = mutation({
  args: {
    id: v.id("workspace"),
  },
  async handler(ctx, args) {
    // Delete all tasks associated with this workspace
    const workspace = await ctx.db.get(args.id);
    if (workspace?.tasks) {
      for (const taskId of workspace.tasks) {
        await ctx.db.delete(taskId);
      }
    }
    await ctx.db.delete(args.id);
  },
});

export const addTaskToWorkspace = mutation({
  args: {
    workspaceId: v.id("workspace"),
    taskId: v.id("tasks"),
  },
  async handler(ctx, args) {
    const workspace = await ctx.db.get(args.workspaceId);
    if (!workspace) throw new Error("Workspace not found");

    const tasks = workspace.tasks || [];
    await ctx.db.patch(args.workspaceId, {
      tasks: [...tasks, args.taskId],
    });
  },
});

// Queries
export const getWorkspace = query({
  args: {
    id: v.id("workspace"),
  },
  async handler(ctx, args) {
    const workspace = await ctx.db.get(args.id);
    return workspace;
  },
});

export const getUserWorkspaces = query({
  args: {
    ownerId: v.id("users"),
  },
  async handler(ctx, args) {
    const workspaces = await ctx.db
      .query("workspace")
      .filter((q) => q.eq(q.field("ownerId"), args.ownerId))
      .collect();
    return workspaces;
  },
});

export const getAllWorkspaces = query({
  args: {},
  async handler(ctx) {
    const workspaces = await ctx.db.query("workspace").collect();
    return workspaces;
  },
});

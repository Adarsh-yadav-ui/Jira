import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { getCurrentUserOrThrow } from "./users";

export const createWorkspace = mutation({
  args: {
    name: v.string(),
    description: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const user = await getCurrentUserOrThrow(ctx);
    return await ctx.db.insert("workspaces", {
      ...args,
      ownerId: user._id,
    });
  },
});

export const updateWorkspace = mutation({
  args: {
    id: v.id("workspaces"),
    name: v.optional(v.string()),
    description: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const user = await getCurrentUserOrThrow(ctx);
    const { id, ...rest } = args;
    const workspace = await ctx.db.get(id);

    if (!workspace) {
      throw new Error("Workspace not found");
    }

    if (workspace.ownerId !== user._id) {
      throw new Error("You are not the owner of this workspace");
    }

    return await ctx.db.patch(id, rest);
  },
});

export const deleteWorkspace = mutation({
  args: {
    id: v.id("workspaces"),
  },
  handler: async (ctx, args) => {
    const user = await getCurrentUserOrThrow(ctx);
    const workspace = await ctx.db.get(args.id);

    if (!workspace) {
      throw new Error("Workspace not found");
    }

    if (workspace.ownerId !== user._id) {
      throw new Error("You are not the owner of this workspace");
    }

    return await ctx.db.delete(args.id);
  },
});

export const getWorkspacesForUser = query({
  args: { currentUser: v.id("users") },
  handler: async (ctx, args) => {
    const user = await args.currentUser;
    return await ctx.db
      .query("workspaces")
      .filter((q) => q.eq(q.field("ownerId"), user))
      .collect();
  },
});

export const getWorkspaceById = query({
  args: {
    id: v.id("workspaces"),
  },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

export const getAllProjectsInWorkspace = query({
  args: {
    workspaceId: v.id("workspaces"),
  },
  handler: async (ctx, args) => {
    const workspace = await ctx.db.get(args.workspaceId);
    if (!workspace?.projects) return [];

    return await Promise.all(
      workspace.projects.map((projectId) => ctx.db.get(projectId))
    );
  },
});
export const getAllProjectsInWorkspaceByUsers = query({
  args: {
    workspaceId: v.id("workspaces"),
    userId: v.optional(v.id("users")),
  },
  handler: async (ctx, args) => {
    const workspace = await ctx.db.get(args.workspaceId);
    if (!workspace?.projects) return [];

    const projects = await Promise.all(
      workspace.projects.map((projectId) => ctx.db.get(projectId))
    );

    // If userId is provided, filter projects by owner
    if (args.userId) {
      return projects.filter(
        (project) => project && project.ownerId === args.userId
      );
    }

    return projects;
  },
});

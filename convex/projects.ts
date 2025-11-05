import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { getCurrentUserOrThrow } from "./users";

export const createProject = mutation({
  args: {
    name: v.string(),
    description: v.optional(v.string()),
    workspaceId: v.id("workspaces"),
  },
  handler: async (ctx, args) => {
    const user = await getCurrentUserOrThrow(ctx);
    const workspace = await ctx.db.get(args.workspaceId);

    if (!workspace) {
      throw new Error("Workspace not found");
    }

    if (workspace.ownerId !== user._id) {
      throw new Error("You are not the owner of this workspace");
    }

    const project = await ctx.db.insert("projects", {
      name: args.name,
      description: args.description,
      ownerId: user._id,
      workspaceId: args.workspaceId,
      tasks: [],
    });

    await ctx.db.patch(args.workspaceId, {
      projects: [...(workspace.projects || []), project],
    });

    return project;
  },
});

export const updateProject = mutation({
  args: {
    id: v.id("projects"),
    name: v.optional(v.string()),
    description: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const user = await getCurrentUserOrThrow(ctx);
    const { id, ...rest } = args;
    const project = await ctx.db.get(id);

    if (!project) {
      throw new Error("Project not found");
    }

    if (project.ownerId !== user._id) {
      throw new Error("You are not the owner of this project");
    }

    return await ctx.db.patch(id, rest);
  },
});

export const deleteProject = mutation({
  args: {
    id: v.id("projects"),
  },
  handler: async (ctx, args) => {
    const user = await getCurrentUserOrThrow(ctx);
    const project = await ctx.db.get(args.id);

    if (!project) {
      throw new Error("Project not found");
    }

    if (project.ownerId !== user._id) {
      throw new Error("You are not the owner of this project");
    }

    // Find workspace that contains this project
    const workspaces = await ctx.db.query("workspaces").collect();

    // Find the workspace containing this project and remove it
    for (const workspace of workspaces) {
      if (workspace.projects?.includes(args.id)) {
        const newProjects = workspace.projects.filter((p) => p !== args.id);
        await ctx.db.patch(workspace._id, { projects: newProjects });
        break;
      }
    }

    return await ctx.db.delete(args.id);
  },
});

export const getProjectsForWorkspace = query({
  args: {
    workspaceId: v.id("workspaces"),
  },
  handler: async (ctx, args) => {
    const workspace = await ctx.db.get(args.workspaceId);
    if (!workspace?.projects?.length) {
      return [];
    }

    const projectDocuments = await Promise.all(
      workspace.projects.map(async (projectId) => {
        const project = await ctx.db.get(projectId);
        return project;
      })
    );

    return projectDocuments.filter(
      (doc): doc is NonNullable<typeof doc> => doc !== null
    );
  },
});

export const getProjectById = query({
  args: {
    id: v.id("projects"),
  },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

export const migrateProjectsToHaveWorkspaceId = mutation({
  args: {},
  handler: async (ctx) => {
    const projects = await ctx.db.query("projects").collect();
    const workspaces = await ctx.db.query("workspaces").collect();

    let updatedCount = 0;

    for (const project of projects) {
      if (project.workspaceId === undefined) {
        // Find the workspace this project belongs to
        const ownerWorkspace = workspaces.find((w) =>
          w.projects?.includes(project._id)
        );

        if (ownerWorkspace) {
          await ctx.db.patch(project._id, { workspaceId: ownerWorkspace._id });
          updatedCount++;
        } else {
          console.log(
            `Could not find workspace for project ${project._id} ("${project.name}")`
          );
        }
      }
    }
    return `Updated ${updatedCount} projects.`;
  },
});
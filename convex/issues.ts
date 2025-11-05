
import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { getCurrentUserOrThrow } from "./users";

export const createIssue = mutation({
  args: {
    title: v.string(),
    description: v.optional(v.string()),
    taskId: v.id("tasks"),
  },
  handler: async (ctx, args) => {
    const user = await getCurrentUserOrThrow(ctx);
    const task = await ctx.db.get(args.taskId);

    if (!task) {
      throw new Error("Task not found");
    }

    if (task.ownerId !== user._id) {
      throw new Error("You are not the owner of this task");
    }

    return await ctx.db.insert("issues", {
      ...args,
    });
  },
});

export const updateIssue = mutation({
  args: {
    id: v.id("issues"),
    title: v.optional(v.string()),
    description: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const user = await getCurrentUserOrThrow(ctx);
    const { id, ...rest } = args;
    const issue = await ctx.db.get(id);

    if (!issue) {
      throw new Error("Issue not found");
    }

    const task = await ctx.db.get(issue.taskId);

    if (!task) {
      throw new Error("Task not found");
    }

    if (task.ownerId !== user._id) {
      throw new Error("You are not the owner of this task");
    }

    return await ctx.db.patch(id, rest);
  },
});

export const deleteIssue = mutation({
  args: {
    id: v.id("issues"),
  },
  handler: async (ctx, args) => {
    const user = await getCurrentUserOrThrow(ctx);
    const issue = await ctx.db.get(args.id);

    if (!issue) {
      throw new Error("Issue not found");
    }

    const task = await ctx.db.get(issue.taskId);

    if (!task) {
      throw new Error("Task not found");
    }

    if (task.ownerId !== user._id) {
      throw new Error("You are not the owner of this task");
    }

    return await ctx.db.delete(args.id);
  },
});

export const getIssuesForTask = query({
  args: {
    taskId: v.id("tasks"),
  },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("issues")
      .filter((q) => q.eq(q.field("taskId"), args.taskId))
      .collect();
  },
});

export const getIssueById = query({
  args: {
    id: v.id("issues"),
  },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

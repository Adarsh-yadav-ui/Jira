import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// Mutations
export const createIssue = mutation({
  args: {
    title: v.string(),
    description: v.optional(v.string()),
    taskId: v.id("tasks"),
  },
  async handler(ctx, args) {
    const issue = await ctx.db.insert("issues", args);
    return issue;
  },
});

export const updateIssue = mutation({
  args: {
    id: v.id("issues"),
    title: v.optional(v.string()),
    description: v.optional(v.string()),
  },
  async handler(ctx, args) {
    const { id, ...rest } = args;
    const issue = await ctx.db.patch(id, rest);
    return issue;
  },
});

export const deleteIssue = mutation({
  args: {
    id: v.id("issues"),
  },
  async handler(ctx, args) {
    await ctx.db.delete(args.id);
  },
});

// Queries
export const getIssue = query({
  args: {
    id: v.id("issues"),
  },
  async handler(ctx, args) {
    const issue = await ctx.db.get(args.id);
    return issue;
  },
});

export const getTaskIssues = query({
  args: {
    taskId: v.id("tasks"),
  },
  async handler(ctx, args) {
    const issues = await ctx.db
      .query("issues")
      .filter((q) => q.eq(q.field("taskId"), args.taskId))
      .collect();
    return issues;
  },
});

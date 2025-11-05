// convex/schema.ts
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    email: v.optional(v.string()),
    clerkUserId: v.string(),
    firstName: v.optional(v.string()),
    lastName: v.optional(v.string()),
    username: v.optional(v.string()),
    imageUrl: v.optional(v.string()),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("byClerkUserId", ["clerkUserId"])
    .index("byEmail", ["email"]),

  workspaces: defineTable({
    name: v.string(),
    description: v.optional(v.string()),
    ownerId: v.id("users"),
    projects: v.optional(v.array(v.id("projects"))),
  }),
  projects: defineTable({
    name: v.string(),
    description: v.optional(v.string()),
    ownerId: v.id("users"),
    workspaceId: v.optional(v.id("workspaces")), // Add this field
    tasks: v.optional(v.array(v.id("tasks"))),
  }),

  tasks: defineTable({
    title: v.string(),
    description: v.optional(v.string()),
    completed: v.boolean(),
    ownerId: v.id("users"),
    status: v.string(),
    priority: v.string(),
    dueDate: v.optional(v.number()),
    workspaceId: v.id("workspaces"),
    projectId: v.id("projects"),
    label: v.optional(v.string()),
    tags: v.optional(v.array(v.string())),
  }),

  issues: defineTable({
    title: v.string(),
    description: v.optional(v.string()),
    taskId: v.id("tasks"),
  }),
});

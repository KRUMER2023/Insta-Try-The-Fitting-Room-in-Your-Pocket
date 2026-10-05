import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  // Table 1: Application-specific user profile synced with Clerk identity
  users: defineTable({
    clerkUserId: v.string(),
    role: v.union(v.literal("user"), v.literal("admin")),
    plan: v.optional(v.union(v.literal("free"), v.literal("paid"))),
    createdAt: v.number(),
    updatedAt: v.number(),
  }).index("by_clerkUserId", ["clerkUserId"]),

  // Table 2: Virtual Try-On sessions and storage references
  tryOns: defineTable({
    userId: v.id("users"),
    personImage: v.id("_storage"),
    garmentImage: v.id("_storage"),
    resultImage: v.optional(v.id("_storage")),
    status: v.union(
      v.literal("processing"),
      v.literal("completed"),
      v.literal("failed")
    ),
    error: v.optional(v.string()),
    createdAt: v.number(),
  })
    .index("by_userId", ["userId"])
    .index("by_userId_createdAt", ["userId", "createdAt"]),

  // Table 3: Structured AI outfit analysis results
  outfitAnalyses: defineTable({
    userId: v.id("users"),
    image: v.id("_storage"),
    result: v.object({
      score: v.number(),
      style: v.string(),
      colors: v.array(v.string()),
      clothingItems: v.array(
        v.object({
          name: v.string(),
          category: v.optional(v.string()),
          color: v.optional(v.string()),
          description: v.optional(v.string()),
        })
      ),
      strengths: v.array(v.string()),
      improvements: v.array(v.string()),
      occasions: v.array(v.string()),
      suggestions: v.array(v.string()),
    }),
    createdAt: v.number(),
  })
    .index("by_userId", ["userId"])
    .index("by_userId_createdAt", ["userId", "createdAt"]),

  // Table 4: Personalized AI outfit recommendations
  recommendations: defineTable({
    userId: v.id("users"),
    input: v.object({
      occasion: v.optional(v.string()),
      weather: v.optional(v.string()),
      style: v.optional(v.string()),
      preferences: v.optional(v.array(v.string())),
      additionalContext: v.optional(v.string()),
      image: v.optional(v.id("_storage")),
    }),
    result: v.array(
      v.object({
        title: v.string(),
        description: v.string(),
        items: v.array(
          v.object({
            name: v.string(),
            category: v.optional(v.string()),
            color: v.optional(v.string()),
            description: v.optional(v.string()),
          })
        ),
        stylingTips: v.array(v.string()),
        suitableFor: v.array(v.string()),
      })
    ),
    createdAt: v.number(),
  })
    .index("by_userId", ["userId"])
    .index("by_userId_createdAt", ["userId", "createdAt"]),

  // Table 5: One continuous AI fashion assistant conversation per user
  conversations: defineTable({
    userId: v.id("users"),
    createdAt: v.number(),
    updatedAt: v.number(),
    messageCount: v.number(),
  })
    .index("by_userId", ["userId"])
    .index("by_userId_updatedAt", ["userId", "updatedAt"]),

  // Table 6: Chat messages for the assistant conversation
  messages: defineTable({
    conversationId: v.id("conversations"),
    role: v.union(v.literal("user"), v.literal("assistant")),
    content: v.string(),
    image: v.optional(v.id("_storage")),
    analysisId: v.optional(v.id("outfitAnalyses")),
    recommendationId: v.optional(v.id("recommendations")),
    requestId: v.optional(v.string()),
    createdAt: v.number(),
  })
    .index("by_conversationId", ["conversationId"])
    .index("by_conversationId_createdAt", ["conversationId", "createdAt"])
    .index("by_conversationId_requestId", ["conversationId", "requestId"]),

  // Table 7: 30-message chunked conversation summaries
  conversationSummaries: defineTable({
    conversationId: v.id("conversations"),
    messageStart: v.number(),
    messageEnd: v.number(),
    summary: v.string(),
    createdAt: v.number(),
  })
    .index("by_conversationId", ["conversationId"])
    .index("by_conversationId_messageEnd", ["conversationId", "messageEnd"]),

  // Table 7.1: Dedicated Assistant request idempotency and generation locks
  assistantRequests: defineTable({
    userId: v.id("users"),
    requestId: v.string(),
    status: v.union(
      v.literal("processing"),
      v.literal("completed"),
      v.literal("failed")
    ),
    conversationId: v.optional(v.id("conversations")),
    responseContent: v.optional(v.string()),
    createdAt: v.number(),
    completedAt: v.optional(v.number()),
  })
    .index("by_userId_requestId", ["userId", "requestId"])
    .index("by_userId_status", ["userId", "status"]),

  // Table 8: User collections and favorites
  collections: defineTable({
    userId: v.id("users"),
    name: v.string(),
    type: v.union(v.literal("system"), v.literal("custom")),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_userId", ["userId"])
    .index("by_userId_type", ["userId", "type"])
    .index("by_userId_name", ["userId", "name"]),

  // Table 9: Collection item associations
  collectionItems: defineTable({
    userId: v.id("users"),
    collectionId: v.id("collections"),
    itemType: v.union(
      v.literal("tryOn"),
      v.literal("recommendation"),
      v.literal("analysis")
    ),
    itemId: v.string(),
    position: v.number(),
    createdAt: v.number(),
  })
    .index("by_collectionId", ["collectionId"])
    .index("by_collectionId_type", ["collectionId", "itemType"])
    .index("by_userId", ["userId"])
    .index("by_item", ["itemId"]),

  // Table 10: Per-user AI usage metrics and rate-limits
  usage: defineTable({
    userId: v.id("users"),
    feature: v.union(
      v.literal("tryOn"),
      v.literal("analyzer"),
      v.literal("recommendations"),
      v.literal("recommendation"),
      v.literal("assistant")
    ),
    period: v.union(
      v.literal("hour"),
      v.literal("day"),
      v.literal("month")
    ),
    periodStart: v.number(),
    count: v.number(),
    updatedAt: v.number(),
  })
    .index("by_userId", ["userId"])
    .index("by_userId_feature_period", ["userId", "feature", "period"])
    .index("by_userId_feature_periodStart", [
      "userId",
      "feature",
      "periodStart",
    ]),

  // Table 11: Idempotent usage reservations for concurrency control
  usageReservations: defineTable({
    userId: v.id("users"),
    feature: v.union(
      v.literal("tryOn"),
      v.literal("analyzer"),
      v.literal("recommendations"),
      v.literal("recommendation"),
      v.literal("assistant")
    ),
    period: v.union(
      v.literal("hour"),
      v.literal("day"),
      v.literal("month")
    ),
    periodStart: v.number(),
    status: v.union(
      v.literal("reserved"),
      v.literal("consumed"),
      v.literal("rolled_back")
    ),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_userId", ["userId"])
    .index("by_status", ["status"])
    .index("by_userId_feature_periodStart", [
      "userId",
      "feature",
      "periodStart",
    ]),
});

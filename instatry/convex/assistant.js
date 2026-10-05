import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { mustGetCurrentUser, getCurrentUser } from "./users";
import { AI_CONFIG } from "./aiConfig";

/**
 * Generates an authenticated Convex Storage upload URL for image attachments.
 * Strictly requires active Clerk session.
 */
export const generateUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    await mustGetCurrentUser(ctx);
    return await ctx.storage.generateUploadUrl();
  },
});

/**
 * Retrieves the authenticated user's single Assistant conversation record.
 * Returns null if user is unauthenticated or has never sent a message.
 */
export const getMyConversation = query({
  args: {},
  handler: async (ctx) => {
    const user = await getCurrentUser(ctx);
    if (!user) return null;

    const conversation = await ctx.db
      .query("conversations")
      .withIndex("by_userId", (q) => q.eq("userId", user._id))
      .unique();

    return conversation;
  },
});

/**
 * Retrieves chronological messages for the authenticated user's Assistant conversation.
 * Resolves Convex Storage IDs to public URLs for client rendering.
 * Strictly verifies conversation ownership against the authenticated user.
 */
export const getMyMessages = query({
  args: {},
  handler: async (ctx) => {
    const user = await getCurrentUser(ctx);
    if (!user) return [];

    const conversation = await ctx.db
      .query("conversations")
      .withIndex("by_userId", (q) => q.eq("userId", user._id))
      .unique();

    if (!conversation) return [];

    const rawMessages = await ctx.db
      .query("messages")
      .withIndex("by_conversationId_createdAt", (q) =>
        q.eq("conversationId", conversation._id)
      )
      .order("asc")
      .collect();

    // Map and resolve storage URLs for attached images and analysis documents
    const messages = await Promise.all(
      rawMessages.map(async (msg) => {
        let imageUrl = null;
        if (msg.image) {
          imageUrl = await ctx.storage.getUrl(msg.image);
        }
        let analysis = null;
        if (msg.analysisId) {
          const analysisDoc = await ctx.db.get(msg.analysisId);
          if (analysisDoc) {
            const analysisImageUrl = await ctx.storage.getUrl(analysisDoc.image);
            analysis = {
              ...analysisDoc,
              imageUrl: analysisImageUrl,
            };
          }
        }
        let recommendation = null;
        if (msg.recommendationId) {
          const recDoc = await ctx.db.get(msg.recommendationId);
          if (recDoc) {
            let recImageUrl = null;
            if (recDoc.input?.image) {
              recImageUrl = await ctx.storage.getUrl(recDoc.input.image);
            }
            recommendation = {
              ...recDoc,
              imageUrl: recImageUrl,
            };
          }
        }
        return {
          id: msg._id,
          role: msg.role,
          content: msg.content,
          image: msg.image,
          imageUrl,
          analysisId: msg.analysisId,
          analysis,
          recommendationId: msg.recommendationId,
          recommendation,
          requestId: msg.requestId,
          createdAt: msg.createdAt,
        };
      })
    );

    return messages;
  },
});

/**
 * Atomically claims a requestId and enforces single-active-request concurrency lock.
 * Independently derives user identity from ctx.auth — never trusts client-supplied userIds.
 */
export const claimRequest = mutation({
  args: {
    requestId: v.string(),
  },
  handler: async (ctx, args) => {
    const user = await mustGetCurrentUser(ctx);
    const now = Date.now();

    // 1. Check if this exact requestId has already been handled for this user
    const existing = await ctx.db
      .query("assistantRequests")
      .withIndex("by_userId_requestId", (q) =>
        q.eq("userId", user._id).eq("requestId", args.requestId)
      )
      .unique();

    if (existing) {
      if (existing.status === "completed") {
        return {
          isCompleted: true,
          responseContent: existing.responseContent || "",
        };
      }
      if (existing.status === "processing") {
        throw new Error("This request is already processing.");
      }
    }

    // 2. Check for single active generation per user (prevents conflicting context generation races)
    const activeRequests = await ctx.db
      .query("assistantRequests")
      .withIndex("by_userId_status", (q) =>
        q.eq("userId", user._id).eq("status", "processing")
      )
      .collect();

    if (activeRequests.length > 0) {
      // If there's an active request still in processing, reject concurrent generation
      throw new Error("Another generation is currently in progress. Please wait.");
    }

    // 3. Atomically record new request in "processing" state
    await ctx.db.insert("assistantRequests", {
      userId: user._id,
      requestId: args.requestId,
      status: "processing",
      createdAt: now,
    });

    return { isCompleted: false };
  },
});

/**
 * Marks an in-flight request as failed upon terminal error.
 * Strictly verifies user ownership.
 */
export const markRequestFailed = mutation({
  args: {
    requestId: v.string(),
  },
  handler: async (ctx, args) => {
    const user = await mustGetCurrentUser(ctx);

    const requestRecord = await ctx.db
      .query("assistantRequests")
      .withIndex("by_userId_requestId", (q) =>
        q.eq("userId", user._id).eq("requestId", args.requestId)
      )
      .unique();

    if (requestRecord && requestRecord.userId === user._id) {
      await ctx.db.patch(requestRecord._id, {
        status: "failed",
        completedAt: Date.now(),
      });
    }

    return { success: true };
  },
});

/**
 * Atomic Chat Persistence Mutation.
 *
 * Executes in a single Convex transaction:
 *   1. Finds or creates the user's single conversation record.
 *   2. Enforces conversation.userId === authenticatedUser._id.
 *   3. Inserts the user message document.
 *   4. Inserts the assistant message document.
 *   5. Marks the assistantRequests record as completed with responseContent.
 *   6. Increments conversation messageCount by 2.
 *   7. Updates conversation updatedAt.
 */
export const persistChatExchange = mutation({
  args: {
    requestId: v.string(),
    userContent: v.string(),
    storageId: v.optional(v.id("_storage")),
    assistantContent: v.string(),
    analysisId: v.optional(v.id("outfitAnalyses")),
    recommendationId: v.optional(v.id("recommendations")),
  },
  handler: async (ctx, args) => {
    const user = await mustGetCurrentUser(ctx);
    const now = Date.now();

    // 1. Find or create the user's single conversation
    let conversation = await ctx.db
      .query("conversations")
      .withIndex("by_userId", (q) => q.eq("userId", user._id))
      .unique();

    if (!conversation) {
      const conversationId = await ctx.db.insert("conversations", {
        userId: user._id,
        createdAt: now,
        updatedAt: now,
        messageCount: 0,
      });
      conversation = await ctx.db.get(conversationId);
    }

    // Ownership verification
    if (conversation.userId !== user._id) {
      throw new Error("Unauthorized conversation access.");
    }

    // 2. Insert User Message
    const userMessageId = await ctx.db.insert("messages", {
      conversationId: conversation._id,
      role: "user",
      content: args.userContent,
      image: args.storageId,
      requestId: args.requestId,
      createdAt: now,
    });

    // 3. Insert Assistant Message
    const assistantMessageId = await ctx.db.insert("messages", {
      conversationId: conversation._id,
      role: "assistant",
      content: args.assistantContent,
      analysisId: args.analysisId,
      recommendationId: args.recommendationId,
      createdAt: now + 1,
    });

    // 4. Mark assistantRequests record as completed
    const requestRecord = await ctx.db
      .query("assistantRequests")
      .withIndex("by_userId_requestId", (q) =>
        q.eq("userId", user._id).eq("requestId", args.requestId)
      )
      .unique();

    if (requestRecord && requestRecord.userId === user._id) {
      await ctx.db.patch(requestRecord._id, {
        status: "completed",
        conversationId: conversation._id,
        responseContent: args.assistantContent,
        completedAt: now,
      });
    }

    // 5. Increment messageCount and update updatedAt
    const currentCount = conversation.messageCount || 0;
    const newMessageCount = currentCount + 2;

    await ctx.db.patch(conversation._id, {
      messageCount: newMessageCount,
      updatedAt: now,
    });

    return {
      conversationId: conversation._id,
      userMessageId,
      assistantMessageId,
      newMessageCount,
    };
  },
});

/**
 * Retrieves bounded context (historical summaries + recent unsummarized raw messages)
 * for the authenticated user's conversation.
 */
export const getConversationContext = query({
  args: {},
  handler: async (ctx) => {
    const user = await mustGetCurrentUser(ctx);

    const conversation = await ctx.db
      .query("conversations")
      .withIndex("by_userId", (q) => q.eq("userId", user._id))
      .unique();

    if (!conversation) {
      return {
        conversationId: null,
        summaries: [],
        recentMessages: [],
        messageCount: 0,
      };
    }

    const limits = AI_CONFIG.features.assistant.contextLimits || {
      maxRecentSummaries: 3,
      maxRecentRawMessages: 30,
    };

    // 1. Fetch latest summaries (up to maxRecentSummaries)
    const rawSummaries = await ctx.db
      .query("conversationSummaries")
      .withIndex("by_conversationId", (q) =>
        q.eq("conversationId", conversation._id)
      )
      .order("asc")
      .collect();

    const summaries = rawSummaries.slice(-limits.maxRecentSummaries);
    const lastSummarizedEnd =
      summaries.length > 0 ? summaries[summaries.length - 1].messageEnd : 0;

    // 2. Fetch raw messages after the last summarized messageEnd
    const allMessages = await ctx.db
      .query("messages")
      .withIndex("by_conversationId_createdAt", (q) =>
        q.eq("conversationId", conversation._id)
      )
      .order("asc")
      .collect();

    // Take unsummarized messages since lastSummarizedEnd, bounded by maxRecentRawMessages
    const unsummarized = allMessages.slice(lastSummarizedEnd);
    const recentMessages = unsummarized.slice(-limits.maxRecentRawMessages).map((m) => ({
      role: m.role,
      content: m.content,
    }));

    return {
      conversationId: conversation._id,
      summaries: summaries.map((s) => ({
        messageStart: s.messageStart,
        messageEnd: s.messageEnd,
        summary: s.summary,
      })),
      recentMessages,
      messageCount: conversation.messageCount || 0,
    };
  },
});

/**
 * Retrieves messages in range [messageStart, messageEnd] for summary generation.
 * Enforces authenticated user ownership of the conversation.
 */
export const getMessagesForSummary = query({
  args: {
    conversationId: v.id("conversations"),
    messageStart: v.number(),
    messageEnd: v.number(),
  },
  handler: async (ctx, args) => {
    const user = await mustGetCurrentUser(ctx);

    const conversation = await ctx.db.get(args.conversationId);
    if (!conversation || conversation.userId !== user._id) {
      throw new Error("Unauthorized conversation access.");
    }

    const allMessages = await ctx.db
      .query("messages")
      .withIndex("by_conversationId_createdAt", (q) =>
        q.eq("conversationId", args.conversationId)
      )
      .order("asc")
      .collect();

    // 1-indexed range [messageStart, messageEnd] -> slice(messageStart - 1, messageEnd)
    const startIndex = Math.max(0, args.messageStart - 1);
    const endIndex = Math.min(allMessages.length, args.messageEnd);

    return allMessages.slice(startIndex, endIndex).map((m) => ({
      role: m.role,
      content: m.content,
    }));
  },
});

/**
 * Idempotently saves an independent 30-message summary.
 * Strictly ensures only one summary exists per (conversationId, messageEnd).
 */
export const saveSummaryIdempotent = mutation({
  args: {
    conversationId: v.id("conversations"),
    messageStart: v.number(),
    messageEnd: v.number(),
    summary: v.string(),
  },
  handler: async (ctx, args) => {
    const user = await mustGetCurrentUser(ctx);

    const conversation = await ctx.db.get(args.conversationId);
    if (!conversation || conversation.userId !== user._id) {
      throw new Error("Unauthorized conversation access.");
    }

    // Check if summary for this messageEnd already exists
    const existing = await ctx.db
      .query("conversationSummaries")
      .withIndex("by_conversationId_messageEnd", (q) =>
        q.eq("conversationId", args.conversationId).eq("messageEnd", args.messageEnd)
      )
      .unique();

    if (existing) {
      return { success: true, message: "Summary already exists." };
    }

    await ctx.db.insert("conversationSummaries", {
      conversationId: args.conversationId,
      messageStart: args.messageStart,
      messageEnd: args.messageEnd,
      summary: args.summary,
      createdAt: Date.now(),
    });

    return { success: true };
  },
});

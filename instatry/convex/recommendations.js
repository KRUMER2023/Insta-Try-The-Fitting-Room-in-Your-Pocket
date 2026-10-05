import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { mustGetCurrentUser, getCurrentUser } from "./users";

/**
 * Generates an authenticated Convex Storage upload URL for recommendation outfit reference images.
 */
export const generateUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    await mustGetCurrentUser(ctx);
    return await ctx.storage.generateUploadUrl();
  },
});

/**
 * Internal/Server mutation to save a validated recommendation result into the recommendations table.
 */
export const saveRecommendationResult = mutation({
  args: {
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
  },
  handler: async (ctx, args) => {
    const user = await mustGetCurrentUser(ctx);
    const now = Date.now();

    const recommendationId = await ctx.db.insert("recommendations", {
      userId: user._id,
      input: args.input,
      result: args.result,
      createdAt: now,
    });

    return recommendationId;
  },
});

/**
 * Query to fetch a specific recommendation by ID with its resolved storage image URL if present.
 */
export const getRecommendation = query({
  args: {
    recommendationId: v.optional(v.id("recommendations")),
  },
  handler: async (ctx, args) => {
    if (!args.recommendationId) return null;

    const user = await getCurrentUser(ctx);
    if (!user) return null;

    const recommendation = await ctx.db.get(args.recommendationId);
    if (!recommendation || recommendation.userId !== user._id) {
      return null;
    }

    let imageUrl = null;
    if (recommendation.input?.image) {
      imageUrl = await ctx.storage.getUrl(recommendation.input.image);
    }

    return {
      ...recommendation,
      imageUrl,
    };
  },
});

/**
 * Query to fetch the user's past recommendations history (most recent 20).
 */
export const getUserRecommendations = query({
  args: {},
  handler: async (ctx) => {
    const user = await getCurrentUser(ctx);
    if (!user) return [];

    const list = await ctx.db
      .query("recommendations")
      .withIndex("by_userId_createdAt", (q) => q.eq("userId", user._id))
      .order("desc")
      .take(20);

    return await Promise.all(
      list.map(async (item) => {
        let imageUrl = null;
        if (item.input?.image) {
          imageUrl = await ctx.storage.getUrl(item.input.image);
        }
        return {
          ...item,
          imageUrl,
        };
      })
    );
  },
});

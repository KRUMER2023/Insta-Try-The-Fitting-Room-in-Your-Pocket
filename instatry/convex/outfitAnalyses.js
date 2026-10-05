import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { mustGetCurrentUser, getCurrentUser } from "./users";

/**
 * Generates a presigned upload URL for uploading an outfit photo to Convex Storage.
 */
export const generateUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    await mustGetCurrentUser(ctx);
    return await ctx.storage.generateUploadUrl();
  },
});

/**
 * Internal/Server mutation to save a validated analysis result into the outfitAnalyses table.
 */
export const saveAnalysisResult = mutation({
  args: {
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
  },
  handler: async (ctx, args) => {
    const user = await mustGetCurrentUser(ctx);
    const now = Date.now();

    const analysisId = await ctx.db.insert("outfitAnalyses", {
      userId: user._id,
      image: args.image,
      result: args.result,
      createdAt: now,
    });

    return analysisId;
  },
});

/**
 * Query to fetch a specific outfit analysis by ID with its resolved storage image URL.
 */
export const getAnalysis = query({
  args: {
    analysisId: v.optional(v.id("outfitAnalyses")),
  },
  handler: async (ctx, args) => {
    if (!args.analysisId) return null;

    const user = await getCurrentUser(ctx);
    if (!user) return null;

    const analysis = await ctx.db.get(args.analysisId);
    if (!analysis || analysis.userId !== user._id) {
      return null;
    }

    const imageUrl = await ctx.storage.getUrl(analysis.image);

    return {
      ...analysis,
      imageUrl,
    };
  },
});

/**
 * Query to fetch the most recent outfit analysis for the currently authenticated user.
 */
export const getLatestAnalysis = query({
  args: {},
  handler: async (ctx) => {
    const user = await getCurrentUser(ctx);
    if (!user) return null;

    const latest = await ctx.db
      .query("outfitAnalyses")
      .withIndex("by_userId_createdAt", (q) => q.eq("userId", user._id))
      .order("desc")
      .first();

    if (!latest) return null;

    const imageUrl = await ctx.storage.getUrl(latest.image);

    return {
      ...latest,
      imageUrl,
    };
  },
});

/**
 * Query to fetch the user's past outfit analysis history (most recent 20).
 */
export const getUserAnalyses = query({
  args: {},
  handler: async (ctx) => {
    const user = await getCurrentUser(ctx);
    if (!user) return [];

    const analyses = await ctx.db
      .query("outfitAnalyses")
      .withIndex("by_userId_createdAt", (q) => q.eq("userId", user._id))
      .order("desc")
      .take(20);

    return await Promise.all(
      analyses.map(async (item) => ({
        ...item,
        imageUrl: await ctx.storage.getUrl(item.image),
      }))
    );
  },
});

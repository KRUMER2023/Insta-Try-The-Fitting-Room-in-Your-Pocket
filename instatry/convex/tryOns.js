import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { mustGetCurrentUser, getCurrentUser } from "./users";

/**
 * Generates a short-lived URL for client-side uploads to Convex File Storage.
 */
export const generateUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    await mustGetCurrentUser(ctx);
    return await ctx.storage.generateUploadUrl();
  },
});

/**
 * Creates a new try-on session record in the "tryOns" table.
 * Status starts as "processing".
 */
export const createTryOn = mutation({
  args: {
    personImage: v.id("_storage"),
    garmentImage: v.id("_storage"),
  },
  handler: async (ctx, args) => {
    const user = await mustGetCurrentUser(ctx);

    const tryOnId = await ctx.db.insert("tryOns", {
      userId: user._id,
      personImage: args.personImage,
      garmentImage: args.garmentImage,
      status: "processing",
      createdAt: Date.now(),
    });

    return tryOnId;
  },
});

/**
 * Fetches a single try-on record by ID with resolved public storage URLs.
 */
export const getTryOn = query({
  args: {
    tryOnId: v.optional(v.id("tryOns")),
  },
  handler: async (ctx, args) => {
    if (!args.tryOnId) return null;

    const user = await getCurrentUser(ctx);
    if (!user) return null;

    const tryOn = await ctx.db.get(args.tryOnId);
    if (!tryOn || tryOn.userId !== user._id) {
      return null;
    }

    const personImageUrl = await ctx.storage.getUrl(tryOn.personImage);
    const garmentImageUrl = await ctx.storage.getUrl(tryOn.garmentImage);
    const resultImageUrl = tryOn.resultImage
      ? await ctx.storage.getUrl(tryOn.resultImage)
      : null;

    return {
      ...tryOn,
      personImageUrl,
      garmentImageUrl,
      resultImageUrl,
    };
  },
});

/**
 * Fetches the user's try-on history sorted by most recent first.
 */
export const getUserTryOns = query({
  args: {},
  handler: async (ctx) => {
    const user = await getCurrentUser(ctx);
    if (!user) return [];

    const tryOns = await ctx.db
      .query("tryOns")
      .withIndex("by_userId", (q) => q.eq("userId", user._id))
      .order("desc")
      .take(20);

    return await Promise.all(
      tryOns.map(async (item) => ({
        ...item,
        personImageUrl: await ctx.storage.getUrl(item.personImage),
        garmentImageUrl: await ctx.storage.getUrl(item.garmentImage),
        resultImageUrl: item.resultImage
          ? await ctx.storage.getUrl(item.resultImage)
          : null,
      }))
    );
  },
});

/**
 * Internal/Server mutation to update the status and result image of a try-on record.
 */
export const updateTryOnStatus = mutation({
  args: {
    tryOnId: v.id("tryOns"),
    status: v.union(
      v.literal("processing"),
      v.literal("completed"),
      v.literal("failed")
    ),
    resultImage: v.optional(v.id("_storage")),
    error: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const tryOn = await ctx.db.get(args.tryOnId);
    if (!tryOn) {
      throw new Error("TryOn record not found");
    }

    await ctx.db.patch(args.tryOnId, {
      status: args.status,
      resultImage: args.resultImage,
      error: args.error,
    });
  },
});

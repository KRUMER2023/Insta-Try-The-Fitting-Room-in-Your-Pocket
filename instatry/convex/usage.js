import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { mustGetCurrentUser, getCurrentUser } from "./users";
import { AI_CONFIG } from "./aiConfig";

/**
 * Calculates the UTC start timestamp for a given quota period.
 * Guarantees that all users share the exact same UTC boundaries regardless of local time.
 *
 * @param {"hour" | "day" | "month"} period
 * @param {number} [now=Date.now()]
 * @returns {number} UTC epoch timestamp in milliseconds
 */
export function calculatePeriodStart(period, now = Date.now()) {
  const date = new Date(now);

  switch (period) {
    case "hour":
      return Date.UTC(
        date.getUTCFullYear(),
        date.getUTCMonth(),
        date.getUTCDate(),
        date.getUTCHours(),
        0,
        0,
        0
      );
    case "month":
      return Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), 1, 0, 0, 0, 0);
    case "day":
    default:
      return Date.UTC(
        date.getUTCFullYear(),
        date.getUTCMonth(),
        date.getUTCDate(),
        0,
        0,
        0,
        0
      );
  }
}

/**
 * Canonical feature key normalizer.
 * Maps legacy or alias names to standard identifiers.
 *
 * @param {string} feature
 * @returns {"tryOn" | "analyzer" | "recommendations" | "assistant"}
 */
function normalizeFeatureKey(feature) {
  if (feature === "recommendation") return "recommendations";
  return feature;
}

/**
 * Resolves the user's plan and feature limit settings from AI_CONFIG.
 *
 * @param {any} user
 * @param {string} feature
 * @returns {{ plan: string, limit: number, period: "hour" | "day" | "month" }}
 */
function resolvePlanLimits(user, feature) {
  const plan = user?.plan || "free";
  const canonicalFeature = normalizeFeatureKey(feature);

  const planConfig = AI_CONFIG.plans[plan] || AI_CONFIG.plans.free;
  const limitConfig =
    planConfig.limits[canonicalFeature] ||
    AI_CONFIG.plans.free.limits[canonicalFeature] || {
      limit: 5,
      period: "day",
    };

  return {
    plan,
    limit: limitConfig.limit,
    period: limitConfig.period,
  };
}

/**
 * Client-safe query to check current usage status.
 * Returns ONLY safe numeric and status info.
 * NEVER exposes prompts, internal model configurations, or API secrets.
 */
export const getUserUsage = query({
  args: {
    feature: v.string(),
  },
  handler: async (ctx, args) => {
    const user = await getCurrentUser(ctx);
    const canonicalFeature = normalizeFeatureKey(args.feature);
    const { plan, limit, period } = resolvePlanLimits(user, canonicalFeature);

    if (!user) {
      return {
        feature: canonicalFeature,
        plan: "free",
        role: "user",
        isAdmin: false,
        unlimited: false,
        limit,
        period,
        count: 0,
        remaining: limit,
      };
    }

    const isAdmin = user.role === "admin";
    const periodStart = calculatePeriodStart(period);

    const usageRecord = await ctx.db
      .query("usage")
      .withIndex("by_userId_feature_periodStart", (q) =>
        q
          .eq("userId", user._id)
          .eq("feature", canonicalFeature)
          .eq("periodStart", periodStart)
      )
      .unique();

    const count = usageRecord ? usageRecord.count : 0;
    const remaining = isAdmin ? null : Math.max(0, limit - count);

    return {
      feature: canonicalFeature,
      plan,
      role: user.role || "user",
      isAdmin,
      unlimited: isAdmin,
      limit: isAdmin ? null : limit,
      period,
      count,
      remaining,
    };
  },
});

/**
 * Atomic Usage Reservation Mutation.
 *
 * Executes user authentication, role check, plan resolution, period calculation,
 * limit verification (bypassed for admins), usage increment, and reservation recording
 * inside a single atomic Convex mutation transaction.
 *
 * Prevents double-clicks and concurrent requests from exceeding quota for normal users,
 * while allowing administrators unlimited AI testing with full audit & lifecycle safety.
 */
export const reserveUsage = mutation({
  args: {
    feature: v.string(),
  },
  handler: async (ctx, args) => {
    const user = await mustGetCurrentUser(ctx);
    const canonicalFeature = normalizeFeatureKey(args.feature);
    const isAdmin = user.role === "admin";
    const { plan, limit, period } = resolvePlanLimits(user, canonicalFeature);
    const now = Date.now();
    const periodStart = calculatePeriodStart(period, now);

    // Read current usage record in the same atomic transaction
    const usageRecord = await ctx.db
      .query("usage")
      .withIndex("by_userId_feature_periodStart", (q) =>
        q
          .eq("userId", user._id)
          .eq("feature", canonicalFeature)
          .eq("periodStart", periodStart)
      )
      .unique();

    const currentCount = usageRecord ? usageRecord.count : 0;

    // Strict quota enforcement for normal users; administrators bypass quota checks
    if (!isAdmin && currentCount >= limit) {
      throw new Error(
        `Usage limit reached for ${canonicalFeature}. You have used ${currentCount}/${limit} allowed requests for this ${period}.`
      );
    }

    // Atomically increment usage metric for audit and usage tracking
    if (usageRecord) {
      await ctx.db.patch(usageRecord._id, {
        count: currentCount + 1,
        updatedAt: now,
      });
    } else {
      await ctx.db.insert("usage", {
        userId: user._id,
        feature: canonicalFeature,
        period,
        periodStart,
        count: 1,
        updatedAt: now,
      });
    }

    // Create a unique reservation token to guarantee idempotent finalization / rollback
    const reservationId = await ctx.db.insert("usageReservations", {
      userId: user._id,
      feature: canonicalFeature,
      period,
      periodStart,
      status: "reserved",
      createdAt: now,
      updatedAt: now,
    });

    const newCount = currentCount + 1;

    return {
      success: true,
      reservationId,
      count: newCount,
      limit: isAdmin ? null : limit,
      remaining: isAdmin ? null : Math.max(0, limit - newCount),
      plan,
      role: user.role || "user",
      isAdmin,
      unlimited: isAdmin,
      period,
    };
  },
});

/**
 * Finalizes a successful usage reservation.
 * Idempotent: subsequent calls with the same reservationId are safely handled.
 */
export const consumeReservation = mutation({
  args: {
    reservationId: v.id("usageReservations"),
  },
  handler: async (ctx, args) => {
    const user = await mustGetCurrentUser(ctx);
    const reservation = await ctx.db.get(args.reservationId);

    if (!reservation || reservation.userId !== user._id) {
      throw new Error("Reservation not found or unauthorized.");
    }

    if (reservation.status === "consumed") {
      return { success: true, message: "Already consumed" };
    }

    if (reservation.status === "rolled_back") {
      throw new Error("Cannot consume an already rolled-back reservation.");
    }

    await ctx.db.patch(args.reservationId, {
      status: "consumed",
      updatedAt: Date.now(),
    });

    return { success: true };
  },
});

/**
 * Rolls back an unused reservation upon AI generation failure.
 * Idempotent: cannot roll back more than once per reservation token.
 * Prevents accidental double-decrementing.
 */
export const rollbackReservation = mutation({
  args: {
    reservationId: v.id("usageReservations"),
  },
  handler: async (ctx, args) => {
    const user = await mustGetCurrentUser(ctx);
    const reservation = await ctx.db.get(args.reservationId);

    if (!reservation || reservation.userId !== user._id) {
      throw new Error("Reservation not found or unauthorized.");
    }

    if (reservation.status === "rolled_back") {
      return { success: true, message: "Already rolled back" };
    }

    if (reservation.status === "consumed") {
      throw new Error("Cannot roll back an already consumed reservation.");
    }

    // Atomically decrement usage count
    const usageRecord = await ctx.db
      .query("usage")
      .withIndex("by_userId_feature_periodStart", (q) =>
        q
          .eq("userId", reservation.userId)
          .eq("feature", reservation.feature)
          .eq("periodStart", reservation.periodStart)
      )
      .unique();

    if (usageRecord) {
      await ctx.db.patch(usageRecord._id, {
        count: Math.max(0, usageRecord.count - 1),
        updatedAt: Date.now(),
      });
    }

    await ctx.db.patch(args.reservationId, {
      status: "rolled_back",
      updatedAt: Date.now(),
    });

    return { success: true };
  },
});

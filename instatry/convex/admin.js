import { query } from "./_generated/server";
import { mustGetCurrentAdmin } from "./users";

/**
 * Server-side Admin Overview Query.
 * Strictly protected: calls mustGetCurrentAdmin(ctx) before querying data.
 */
export const getOverviewStats = query({
  args: {},
  handler: async (ctx) => {
    // 1. Authorize admin
    const adminUser = await mustGetCurrentAdmin(ctx);

    // 2. Fetch high-level metrics
    const [allUsers, tryOns, analyses] = await Promise.all([
      ctx.db.query("users").collect(),
      ctx.db.query("tryOns").collect(),
      ctx.db.query("outfitAnalyses").collect(),
    ]);

    const adminCount = allUsers.filter((u) => u.role === "admin").length;
    const paidCount = allUsers.filter((u) => u.plan === "paid").length;

    const completedTryOns = tryOns.filter((t) => t.status === "completed").length;
    const failedTryOns = tryOns.filter((t) => t.status === "failed").length;

    return {
      adminId: adminUser._id,
      totalUsers: allUsers.length,
      adminCount,
      paidCount,
      freeCount: allUsers.length - paidCount,
      totalTryOns: tryOns.length,
      completedTryOns,
      failedTryOns,
      totalAnalyses: analyses.length,
    };
  },
});

/**
 * Server-side Admin User Directory Query.
 * Strictly protected: calls mustGetCurrentAdmin(ctx).
 */
export const getUsersList = query({
  args: {},
  handler: async (ctx) => {
    await mustGetCurrentAdmin(ctx);

    const users = await ctx.db.query("users").order("desc").take(50);
    return users.map((u) => ({
      _id: u._id,
      clerkUserId: u.clerkUserId,
      role: u.role,
      plan: u.plan || "free",
      createdAt: u.createdAt,
      updatedAt: u.updatedAt,
    }));
  },
});

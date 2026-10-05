import { mutation, query } from "./_generated/server";

/**
 * Helper to check if a user's verified Clerk email is present in the server-side ADMIN_EMAILS allowlist.
 * Strictly executed server-side. Supports comma-separated list of emails.
 *
 * @param {string | undefined} email
 * @returns {boolean}
 */
export function isConfiguredAdminEmail(email) {
  if (!email || typeof email !== "string") return false;
  const adminEmailsEnv = process.env.ADMIN_EMAILS || "";
  if (!adminEmailsEnv.trim()) return false;

  const target = email.trim().toLowerCase();
  const allowlist = adminEmailsEnv
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);

  return allowlist.includes(target);
}

/**
 * Server-side helper to resolve the authenticated Convex user from Clerk JWT identity.
 * Always derives the identity from ctx.auth — never trusts client-supplied userIds.
 *
 * @param {import("./_generated/server").QueryCtx | import("./_generated/server").MutationCtx} ctx
 * @returns {Promise<any | null>} The Convex user record or null if unauthenticated / not found.
 */
export async function getCurrentUser(ctx) {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity) {
    return null;
  }

  const user = await ctx.db
    .query("users")
    .withIndex("by_clerkUserId", (q) => q.eq("clerkUserId", identity.subject))
    .unique();

  return user;
}

/**
 * Server-side helper that enforces an authenticated user exists.
 * Throws an error if unauthenticated or user record is not found.
 *
 * @param {import("./_generated/server").QueryCtx | import("./_generated/server").MutationCtx} ctx
 * @returns {Promise<any>}
 */
export async function mustGetCurrentUser(ctx) {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity) {
    throw new Error("Unauthenticated: valid Clerk session required.");
  }

  const user = await ctx.db
    .query("users")
    .withIndex("by_clerkUserId", (q) => q.eq("clerkUserId", identity.subject))
    .unique();

  if (!user) {
    throw new Error("User record not found in Convex database.");
  }

  return user;
}

/**
 * Server-side helper that enforces the authenticated user has active admin privileges.
 * Throws an authorization error if unauthenticated or role !== "admin".
 *
 * @param {import("./_generated/server").QueryCtx | import("./_generated/server").MutationCtx} ctx
 * @returns {Promise<any>} The authenticated admin user record
 */
export async function mustGetCurrentAdmin(ctx) {
  const user = await mustGetCurrentUser(ctx);
  if (user.role !== "admin") {
    throw new Error("Unauthorized: Admin privileges required.");
  }
  return user;
}

/**
 * Query to get the currently authenticated Convex user.
 * Returns safe user info along with isAdmin boolean for UX rendering.
 */
export const current = query({
  args: {},
  handler: async (ctx) => {
    const user = await getCurrentUser(ctx);
    if (!user) return null;
    return {
      ...user,
      isAdmin: user.role === "admin",
    };
  },
});

/**
 * Mutation to get or safely create the Convex user record corresponding to the Clerk identity.
 * Avoids duplicate users by querying the by_clerkUserId index before insertion.
 * Automatically provisions/syncs role: "admin" if verified email is in server-side ADMIN_EMAILS.
 */
export const getOrCreateCurrentUser = mutation({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Unauthenticated: cannot get or create user without Clerk identity.");
    }

    const clerkUserId = identity.subject;
    const shouldBeAdmin = isConfiguredAdminEmail(identity.email);

    // Look up existing user via index
    const existingUser = await ctx.db
      .query("users")
      .withIndex("by_clerkUserId", (q) => q.eq("clerkUserId", clerkUserId))
      .unique();

    if (existingUser) {
      // Automatically sync admin role if designated in ADMIN_EMAILS
      if (shouldBeAdmin && existingUser.role !== "admin") {
        await ctx.db.patch(existingUser._id, {
          role: "admin",
          updatedAt: Date.now(),
        });
        return await ctx.db.get(existingUser._id);
      }
      return existingUser;
    }

    const now = Date.now();
    const newUserId = await ctx.db.insert("users", {
      clerkUserId,
      role: shouldBeAdmin ? "admin" : "user",
      createdAt: now,
      updatedAt: now,
    });

    return await ctx.db.get(newUserId);
  },
});

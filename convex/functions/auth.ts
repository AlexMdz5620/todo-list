import { query, QueryCtx } from "../_generated/server";

/**
 * Helper interno para obtener el usuario actual.
 * No es una query/mutation pública.
 */
export async function getCurrentUser(ctx: QueryCtx) {
  const identity = await ctx.auth.getUserIdentity();

  if (!identity) {
    // console.log("❌ No hay identidad de Clerk");
    return null;
  }

  const user = await ctx.db
    .query("users")
    .withIndex("by_clerkUserId", (q) => q.eq("clerkUserId", identity.subject))
    .unique();

  return user;
}

export const getCurrentUserQuery = query({
  handler: async (ctx) => {
    return await getCurrentUser(ctx);
  },
});

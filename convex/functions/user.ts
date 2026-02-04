import { v } from "convex/values";
import { mutation, query } from "../_generated/server";
import { getCurrentUser } from "./auth";
import { Doc } from "../_generated/dataModel";

export const syncUser = mutation({
  args: {
    // Datos que vienen desde el cliente (del hook useUser() de Clerk)
    clerkUserData: v.object({
      id: v.string(),
      email: v.string(),
      firstName: v.optional(v.string()),
      lastName: v.optional(v.string()),
    }),
  },
  handler: async (
    ctx,
    { clerkUserData: { id, email, firstName, lastName } },
  ) => {
    // 1. Buscar usuario existente por clerkUserId
    const existingUser = await ctx.db
      .query("users")
      .withIndex("by_clerkUserId", (q) => q.eq("clerkUserId", id))
      .unique();

    const now = Date.now();
    const userData = {
      clerkUserId: id,
      email,
      name: firstName || "",
      lastName: lastName || "",
      lastSyncedAt: now,
    };

    if (existingUser) {
      // 2. Si existe, actualizar (excepto el rol, que se mantiene)
      await ctx.db.patch(existingUser._id, userData);
      return { ...existingUser, ...userData, _id: existingUser._id };
    } else {
      // 3. Si es nuevo, crear con rol por defecto 'user'
      const newUserId = await ctx.db.insert("users", {
        ...userData,
        role: "user", // Rol por defecto
        isActive: true, // Activo por defecto
        isPro: false, // No es Pro por defecto
      });
      return { ...userData, _id: newUserId, role: "user" as const };
    }
  },
});

/**
 * Acciones del Administrador
 */
export const getAllUsers = query({
  handler: async (ctx) => {
    const currentUser = await getCurrentUser(ctx);
    if (!currentUser) throw new Error("No autenticado");

    if (currentUser.role !== "admin") {
      throw new Error("Requiere rol de administrador");
    }

    const users = await ctx.db.query("users").collect();

    const usersWithSub = await Promise.all(
      users.map(async (user) => {
        const subscription = await ctx.db
          .query("subscriptions")
          .withIndex("by_userId", (q) => q.eq("userId", user._id))
          .first(); // Traemos la más reciente

        return {
          ...user,
          subscription, // Esto será el objeto de la tabla 'subscriptions' o null
        };
      }),
    );
    return usersWithSub;
  },
});

export const updateProfile = mutation({
  args: {
    name: v.optional(v.string()),
    lastName: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const currentUser = await getCurrentUser(ctx);
    if (!currentUser) throw new Error("No autenticado");

    // Solo actualizamos name y lastName
    const updates: Partial<
      Pick<Doc<"users">, "name" | "lastName" | "lastSyncedAt">
    > = {};

    if (args.name !== undefined) updates.name = args.name;
    if (args.lastName !== undefined) updates.lastName = args.lastName;

    // Actualizamos lastSyncedAt para marcar cuando se modificó
    updates.lastSyncedAt = Date.now();

    await ctx.db.patch(currentUser._id, updates);

    return { success: true };
  },
});

export const blockUser = mutation({
  args: { id: v.id("users") },
  handler: async (ctx, { id }) => {
    const currentUser = await getCurrentUser(ctx);
    if (!currentUser) throw new Error("No autenticado");

    if (currentUser.role !== "admin") {
      throw new Error("Requiere rol de administrador");
    }

    const user = await ctx.db.get("users", id);
    await ctx.db.patch(id, {
      isActive: !user?.isActive,
    });
  },
});

export const deletUser = mutation({
  args: { id: v.id("users") },
  handler: async (ctx, { id }) => {
    const currentUser = await getCurrentUser(ctx);
    if (!currentUser) throw new Error("No autenticado");

    if (currentUser.role !== "admin") {
      throw new Error("Requiere rol de administrador");
    }

    await ctx.db.delete("users", id);
  },
});

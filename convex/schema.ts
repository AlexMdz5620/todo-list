import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    clerkUserId: v.string(),
    email: v.string(),
    name: v.optional(v.string()),
    lastName: v.optional(v.string()),
    // Rol por defecto 'user'. Usa index para búsquedas por rol.
    role: v.union(v.literal("admin"), v.literal("user")),
    // Marca de tiempo de última actualización desde Clerk
    lastSyncedAt: v.number(),
    isActive: v.boolean(),

    plan: v.string(),
    stripeCustomerId: v.optional(v.string()), // ID del cliente en Stripe
    isPro: v.boolean(), // Switch rápido para saber si es Pro
  })
    .index("by_clerkUserId", ["clerkUserId"]) // Búsqueda rápida por ID de Clerk
    .index("by_stripeCustomerId", ["stripeCustomerId"])
    .index("by_role", ["role"]), // Útil si necesitas listar todos los admins

  // Tabla para registrar los detalles del pago/suscripción
  subscriptions: defineTable({
    userId: v.id("users"),
    stripeSubscriptionId: v.string(), // ID de la suscripción o del Checkout Session
    status: v.string(), // 'complete', 'active', 'canceled', etc.
    planType: v.literal("pro_lifetime"), // Por si a futuro agregas más planes
  })
    .index("by_userId", ["userId"])
    .index("by_stripeSubscriptionId", ["stripeSubscriptionId"]),

  planSettings: defineTable({
    planName: v.string(), // "Starter", "Pro", etc.
    maxTasks: v.number(), // El límite dinámico
  }).index("by_planName", ["planName"]),

  todos: defineTable({
    title: v.string(),
    completed: v.boolean(),
    // Relación con el usuario usando el Clerk ID o un ID de referencia
    userId: v.id("users"),
    // createdAt y updatedAt son buenas prácticas
    createdAt: v.number(),
    updatedAt: v.optional(v.number()),
  })
    .index("by_userId", ["userId"]) // Para listar todos de un usuario
    .index("by_userId_completed", ["userId", "completed"]), // Para filtrar
});

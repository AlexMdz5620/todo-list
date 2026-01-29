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
  })
    .index("by_clerkUserId", ["clerkUserId"]) // Búsqueda rápida por ID de Clerk
    .index("by_role", ["role"]), // Útil si necesitas listar todos los admins

  todos: defineTable({
    title: v.string(),
    completed: v.boolean(),
    // Relación con el usuario usando el Clerk ID o un ID de referencia (ver abajo)
    userId: v.id("users"),
    // createdAt y updatedAt son buenas prácticas
    createdAt: v.number(),
    updatedAt: v.optional(v.number()),
  })
    .index("by_userId", ["userId"]) // Para listar todos de un usuario
    .index("by_userId_completed", ["userId", "completed"]), // Para filtrar
});

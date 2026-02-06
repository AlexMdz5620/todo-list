import { v } from "convex/values";
import { mutation, query } from "../_generated/server";
import { getCurrentUser } from "./auth";

export const create = mutation({
  args: { title: v.string() },
  handler: async (ctx, { title }) => {
    const currentUser = await getCurrentUser(ctx);
    if (!currentUser) throw new Error("No autenticado");

    // 1. Contar cuántos todos tiene el usuario actualmente
    const planSetting = await ctx.db
      .query("planSettings")
      .withIndex("by_planName", (q) => q.eq("planName", currentUser.plan))
      .unique();

    // 2. Aplicar la regla de negocio: ¿Límite alcanzado y NO es Pro?
    const MAX_LIMIT = planSetting?.maxTasks ?? 5;

    const userTodos = await ctx.db
      .query("todos")
      .withIndex("by_userId", (q) => q.eq("userId", currentUser._id))
      .collect();

    if (userTodos.length >= MAX_LIMIT) {
      return {
        msg: "Límite alcanzado",
        error: [
          `Tu plan ${currentUser.plan} solo permite hasta ${MAX_LIMIT} tareas.`,
        ],
      };
    }

    try {
      await ctx.db.insert("todos", {
        title,
        completed: false,
        userId: currentUser._id,
        createdAt: Date.now(),
      });
      return {
        msg: "Tarea creada con éxito",
        error: [],
      };
    } catch (error) {
      return {
        msg: "Error al crear la tarea",
        error: [error],
      };
    }
  },
});

export const getAll = query({
  args: {},
  handler: async (ctx) => {
    const currentUser = await getCurrentUser(ctx);
    if (!currentUser) {
      console.log("getAll: Usuario no autenticado aún");
      return null;
    }

    return await ctx.db
      .query("todos")
      .withIndex("by_userId", (q) => q.eq("userId", currentUser._id))
      .collect();
  },
});

export const toggle = mutation({
  args: { _id: v.id("todos") },
  handler: async (ctx, { _id }) => {
    const currentUser = await getCurrentUser(ctx);
    if (!currentUser) throw new Error("No autenticado");

    try {
      const todo = await ctx.db.get("todos", _id);
      await ctx.db.patch(_id, {
        completed: !todo?.completed,
      });
      return {
        msg: "Tarea actualizada correctamente.",
        error: [],
      };
    } catch (error) {
      return {
        msg: "Error al actualizar la tarea.",
        error: [error],
      };
    }
  },
});

export const deleted = mutation({
  args: { _id: v.id("todos") },
  handler: async (ctx, { _id }) => {
    const currentUser = await getCurrentUser(ctx);
    if (!currentUser) throw new Error("No autenticado");

    try {
      await ctx.db.delete("todos", _id);
      return {
        msg: "Tarea eliminada correctamente.",
        error: [],
      };
    } catch (error) {
      return {
        msg: "Error al eliminar la tarea.",
        error: [error],
      };
    }
  },
});

import { v } from "convex/values";
import { mutation, query } from "../_generated/server";

export const create = mutation({
  args: { title: v.string(), completed: v.boolean() },
  handler: async (ctx, { title, completed }) => {
    try {
      await ctx.db.insert("todo", { title, completed });
      return {
        msg: "",
        error: [],
      };
    } catch (error) {
      return {
        msg: "Error al crear el usuario",
        error: [error],
      };
    }
  },
});

export const getAll = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("todo").collect();
  },
});

export const toggle = mutation({
  args: { _id: v.id("todo") },
  handler: async (ctx, { _id }) => {
    const todo = await ctx.db.get("todo", _id);
    await ctx.db.patch(_id, {
      completed: !todo?.completed,
    });
  },
});

export const deleted = mutation({
  args: { _id: v.id("todo") },
  handler: async (ctx, { _id }) => {
    try {
      await ctx.db.delete("todo", _id);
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

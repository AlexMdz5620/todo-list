import { v } from "convex/values";
import { mutation, query } from "../_generated/server";

export const updatePlanSettings = mutation({
  args: {
    planName: v.string(),
    maxTasks: v.number(),
  },
  handler: async (ctx, { planName, maxTasks }) => {
    const existing = await ctx.db
      .query("planSettings")
      .withIndex("by_planName", (q) => q.eq("planName", planName))
      .unique();
    if (existing) {
      await ctx.db.patch(existing._id, { maxTasks });
      console.log(`Plan ${planName} actualizado a ${maxTasks} tareas.`);
    } else {
      await ctx.db.insert("planSettings", { planName, maxTasks });
      console.log(
        `Plan ${planName} creado con un límite de ${maxTasks} tareas.`,
      );
    }
  },
});

/**
 * Query para obtener la configuración de un plan específico.
 * La usaremos en el Frontend para mostrar el límite dinámico.
 */
export const getPlanSettings = query({
  args: { planName: v.string() },
  handler: async (ctx, { planName }) => {
    return await ctx.db
      .query("planSettings")
      .withIndex("by_planName", (q) => q.eq("planName", planName))
      .unique();
  },
});

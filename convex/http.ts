import { httpRouter } from "convex/server";
import { httpAction } from "./_generated/server";
import { api } from "./_generated/api";

const http = httpRouter();

http.route({
  path: "/stripe-webhook",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    const signature = request.headers.get("stripe-signature") as string;
    const body = await request.text();

    try {
      // 1.- Validar que el mensaje viene de Stripe
      await ctx.runAction(api.functions.stripe.fulfill, {
        signature,
        body,
      });

      return new Response(null, { status: 200 });
    } catch (error) {
      console.error("Webhook error: ", error);
      return new Response("Webhook handler failed", { status: 400 });
    }
  }),
});

http.route({
  path: "/sanity-webhook",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    try {
      const body = await request.json();

      // Asumimos que Sanity envía 'name' y 'maxTasks'
      if (body.name && body.maxTasks !== undefined) {
        const cleanPlanName = body.name.replace(/^"|"$/g, "").trim();

        await ctx.runMutation(api.functions.plans.updatePlanSettings, {
          planName: cleanPlanName,
          maxTasks: body.maxTasks,
        });
      }
      return new Response("OK", { status: 200 });
    } catch (error) {
      console.error("Sanity Webhook error:", error);
      return new Response("Error", { status: 400 });
    }
  }),
});

export default http;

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

export default http;

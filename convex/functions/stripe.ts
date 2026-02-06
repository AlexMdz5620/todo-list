import Stripe from "stripe";
import { action, internalMutation } from "../_generated/server";
import { api, internal } from "../_generated/api";
import { v } from "convex/values";
import { Id } from "../_generated/dataModel";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2026-01-28.clover",
});

export const createCheckoutSession = action({
  args: {},
  handler: async (ctx): Promise<string | null> => {
    const user = await ctx.runQuery(api.functions.auth.getCurrentUserQuery);
    if (!user) throw new Error("No autenticado");

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price: "price_1SxZ7QFKHWz37QLuLQ9QIeGu",
          quantity: 1,
        },
      ],
      mode: "subscription",
      success_url: `${process.env.NEXT_PUBLIC_URL}/dashboard?payment=success`,
      cancel_url: `${process.env.NEXT_PUBLIC_URL}/dashboard?payment=cancel`,
      metadata: {
        userId: user._id.toString(),
      },
    });

    return session.url;
  },
});

export const fulfill = action({
  args: { signature: v.string(), body: v.string() },
  handler: async (ctx, { signature, body }) => {
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

    try {
      const event = await stripe.webhooks.constructEventAsync(
        body,
        signature,
        webhookSecret,
      );

      console.log("✅ Evento verificado exitosamente:", event.type);

      if (event.type === "checkout.session.completed") {
        const session = event.data.object as Stripe.Checkout.Session;
        const userId = session.metadata?.userId;

        console.log("ID de usuario en metadata:", userId);

        if (userId) {
          const subscriptionId = session.subscription as string;
          // const singlePayment = session.id as string;
          const status = session.status as string;

          await ctx.runMutation(internal.functions.stripe.upgradeUserToPro, {
            userId: userId as Id<"users">,
            stripeCustomerId: session.customer as string,
            stripeSubscriptionId: subscriptionId,
            // singlePayment,
            statusPayment: status,
          });
        }
      }

      return { success: true };
    } catch (error) {
      console.error("Error verificando webhook", error);
      throw new Error("Webhook signature verification failed");
    }
  },
});

export const upgradeUserToPro = internalMutation({
  args: {
    userId: v.id("users"),
    stripeCustomerId: v.string(),
    stripeSubscriptionId: v.string(),
    // singlePayment: v.string(),
    statusPayment: v.string(),
  },
  handler: async (
    ctx,
    { userId, stripeCustomerId, stripeSubscriptionId, statusPayment },
  ) => {
    await ctx.db.patch(userId, {
      isPro: true,
      stripeCustomerId: stripeCustomerId,
      plan: "Pro",
    });

    await ctx.db.insert("subscriptions", {
      userId: userId,
      stripeSubscriptionId: stripeSubscriptionId,
      status: statusPayment,
      planType: "pro_lifetime",
    });

    console.log(
      `Usuario ${userId} actualizado a PRO y suscripción ${stripeSubscriptionId} registrada 🚀`,
    );
  },
});

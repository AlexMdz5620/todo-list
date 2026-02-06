"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAction, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";

export default function PricingRedirectHandler() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const user = useQuery(api.functions.auth.getCurrentUserQuery);
  const getCheckoutUrl = useAction(api.functions.stripe.createCheckoutSession);

  useEffect(() => {
    const checkRedirect = async () => {
      const checkoutParam = searchParams.get("checkout");

      // Si el usuario ya cargó y la URL dice que hay que cobrar
      if (checkoutParam === "true" && user) {
        try {
          // Limpiamos la URL para evitar bucles
          router.replace("/pricing");

          // Llamamos a Stripe
          const url = await getCheckoutUrl();
          if (url) window.location.href = url;
        } catch (error) {
          console.error("Error iniciando checkout automático:", error);
        }
      }
    };

    checkRedirect();
  }, [searchParams, user, getCheckoutUrl, router]);

  return null; // Este componente no renderiza nada visual
}

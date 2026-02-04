"use client";

import { api } from "@/convex/_generated/api";
import { useAction } from "convex/react";
import { useState } from "react";

export default function UpgradeButton() {
  const [isLoading, setIsLoading] = useState(false);

  // Traer la acción del backend:
  const getCheckoutUrl = useAction(api.functions.stripe.createCheckoutSession);

  const handleUpgrade = async () => {
    try {
      setIsLoading(true);
      // Llamamos la acción para obtener la URL del Stripe
      const url = await getCheckoutUrl();

      if (url) {
        // Redirigir al usuario fuera de la app
        window.location.href = url;
      }
    } catch (error) {
      console.error("Error al ir a Stripe:", error);
      alert("Hubo un error al procesar el pago");
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <button
      onClick={handleUpgrade}
      disabled={isLoading}
      className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 disabled:opacity-50"
    >
      {isLoading ? "Loading..." : "Upgrade to Pro (Unlimited)"}
    </button>
  );
}

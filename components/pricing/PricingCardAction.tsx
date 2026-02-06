"use client";

import { useUser, SignUpButton } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import { useQuery, useAction } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface PricingCardActionProps {
  planName: string;
  buttonText: string;
  isPopular: boolean; // Usamos esto para el estilo del botón
  price: string; // Para determinar si es de pago
}

export default function PricingCardAction({
  planName,
  buttonText,
  isPopular,
  price,
}: PricingCardActionProps) {
  const { isSignedIn, isLoaded } = useUser();
  const user = useQuery(api.functions.auth.getCurrentUserQuery);
  const getCheckoutUrl = useAction(api.functions.stripe.createCheckoutSession);
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  // Determinar si este plan es "Pro" (puedes ajustar esta lógica según tus datos de Sanity)
  // Por ejemplo, si el precio no es "$0" o si el nombre incluye "Pro"
  const isPaidPlan = price !== "$0" && price !== "Free";

  const handleUpgrade = async () => {
    setIsLoading(true);
    try {
      const url = await getCheckoutUrl();
      if (url) window.location.href = url;
    } catch (error) {
      console.error(error);
      alert("Error al conectar con Stripe");
    } finally {
      setIsLoading(false);
    }
  };

  // 1. Estado de carga inicial (evita saltos)
  if (!isLoaded) {
    return (
      <Button disabled className="w-full mt-8">
        Loading...
      </Button>
    );
  }

  // 2. Lógica si el usuario está LOGUEADO
  if (isSignedIn) {
    // Si ya tiene este plan
    if (user?.plan === planName) {
      return (
        <Button className="w-full mt-8" variant="outline" disabled>
          Tu Plan Actual
        </Button>
      );
    }

    // Si es un plan de pago (Upgrade)
    if (isPaidPlan) {
      return (
        <Button
          className="w-full mt-8"
          variant={isPopular ? "default" : "outline"}
          onClick={handleUpgrade}
          disabled={isLoading}
        >
          {isLoading ? "Procesando..." : buttonText}
        </Button>
      );
    }

    // Si es el plan gratuito (Downgrade o ir al dashboard)
    return (
      <Button
        className="w-full mt-8"
        variant="outline"
        onClick={() => router.push("/dashboard")}
      >
        Ir al Dashboard
      </Button>
    );
  }

  // 3. Lógica si el usuario NO ESTÁ LOGUEADO (Sign Up)
  return (
    <SignUpButton
      mode="modal"
      // Si es plan de pago, redirige a pricing?checkout=true. Si no, al dashboard.
      forceRedirectUrl={isPaidPlan ? "/pricing?checkout=true" : "/dashboard"}
    >
      <Button
        className="w-full mt-8"
        variant={isPopular ? "default" : "outline"}
      >
        {buttonText}
      </Button>
    </SignUpButton>
  );
}

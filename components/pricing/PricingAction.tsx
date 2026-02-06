"use client";

import { useUser, SignUpButton } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import UpgradeButton from "../stripe/UpgradeButton"; // Tu botón existente de Stripe
import { useRouter } from "next/navigation";

interface PricingActionProps {
  isProPlan: boolean;
}

export default function PricingAction({ isProPlan }: PricingActionProps) {
  const { isSignedIn, isLoaded } = useUser();
  const router = useRouter();

  // 1. Estado de carga: Mostramos un botón deshabilitado para evitar saltos visuales
  if (!isLoaded) {
    return (
      <Button disabled className="w-full">
        Loading...
      </Button>
    );
  }

  // 2. Si el usuario YA tiene sesión iniciada
  if (isSignedIn) {
    if (isProPlan) {
      // Si quiere el Pro, mostramos tu botón de Stripe
      return <UpgradeButton />;
    } else {
      // Si es el plan gratuito, lo mandamos al dashboard
      return (
        <Button className="w-full" onClick={() => router.push("/dashboard")}>
          Go to Dashboard
        </Button>
      );
    }
  }

  // 3. Si el usuario NO tiene sesión (Aquí ocurre la magia)
  // Usamos el SignUpButton de Clerk.
  // forceRedirectUrl: A dónde va después de registrarse.
  // Le pasamos un query param '?checkout=true' para saber que quería pagar.
  return (
    <SignUpButton
      mode="modal"
      forceRedirectUrl={isProPlan ? "/pricing?checkout=true" : "/dashboard"}
    >
      <Button className="w-full">
        {isProPlan ? "Sign up & Upgrade" : "Get Started for Free"}
      </Button>
    </SignUpButton>
  );
}

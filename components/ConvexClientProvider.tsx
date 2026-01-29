"use client";

import { useAuth } from "@clerk/nextjs";
import { ConvexReactClient } from "convex/react";
import { ConvexProviderWithClerk } from "convex/react-clerk";
import { ReactNode, useEffect } from "react";
import { api } from "@/convex/_generated/api";
import { useUser } from "@clerk/nextjs";
import { useMutation } from "convex/react";

const convex = new ConvexReactClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

export function ConvexClientProvider({ children }: { children: ReactNode }) {
  return (
    <ConvexProviderWithClerk client={convex} useAuth={useAuth}>
      <HydroProfile />
      {children}
    </ConvexProviderWithClerk>
  );
}

export default function HydroProfile() {
  // 1. Obtener el usuario autenticado desde Clerk
  const { user: clerkUser, isLoaded: isClerkUserLoaded } = useUser();
  // 2. Obtener la mutación para sincronizar
  const syncUser = useMutation(api.functions.user.syncUser);

  useEffect(() => {
    // 3. Solo ejecutar cuando Clerk haya cargado el usuario y éste exista
    if (isClerkUserLoaded && clerkUser) {
      // 4. Llamar a la mutación con los datos del usuario de Clerk
      syncUser({
        clerkUserData: {
          id: clerkUser.id, // El 'subject' o clerkUserId
          email: clerkUser.primaryEmailAddress?.emailAddress || "",
          firstName: clerkUser.firstName || undefined, // Clerk puede devolver null
          lastName: clerkUser.lastName || undefined,
        },
      })
        .then(() => {
          console.log("✅ Usuario sincronizado con Convex");
        })
        .catch((err) => {
          console.error("❌ Error sincronizando usuario:", err);
        });
    }
  }, [isClerkUserLoaded, clerkUser, syncUser]);
  return null;
}

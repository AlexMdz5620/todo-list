import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

// Definir qué rutas son públicas
const isPublicRoute = createRouteMatcher([
  "/",
  "/studio",
  "/pricing",
  "sign-in(.*)", // Permite todas las subrutas de sign-in
  "sign-un(.*)", // Permite todas las subrutas de sign-up
]);

export default clerkMiddleware(async (auth, req) => {
  if (!isPublicRoute(req)) {
    // Protege todas las rutas que NO son públicas
    await auth.protect();
  }
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};

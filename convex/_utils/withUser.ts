import { MutationCtx, QueryCtx } from "../_generated/server";
import { getCurrentUser } from "../functions/auth";

/**
 * Envuelve la lógica de un handler y garantiza que haya un usuario autenticado.
 * Le pasa el `currentUser` a la función envuelta.
 */
export const withUser = async <T>(
  ctx: QueryCtx | MutationCtx,
  handler: (
    ctx: QueryCtx | MutationCtx,
    user: NonNullable<Awaited<ReturnType<typeof getCurrentUser>>>,
  ) => Promise<T>,
): Promise<T> => {
  const currentUser = await getCurrentUser(ctx);
  if (!currentUser) {
    throw new Error("Debes estar autenticado para realizar esta acción.");
  }
  // Si hay usuario, ejecuta la lógica pasándoselo como argumento
  return await handler(ctx, currentUser);
};

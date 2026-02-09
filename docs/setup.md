# Configuración Técnica

### 1. Clerk JWT Template

Para que la integración funcione, en el Dashboard de Clerk debes:

1. Ir a **JWT Templates**.
2. Crear un nuevo template llamado `convex`.
3. Copiar el Issuer URL para la variable de entorno.

### 2. Variables de Entorno (Convex Dashboard)

Es obligatorio configurar estas llaves para el funcionamiento de los Webhooks y el borrado de cuenta:

- `CLERK_JWT_ISSUER_DOMAIN`: URL del emisor de Clerk.
- `CLERK_SECRET_KEY`: Para borrar usuarios mediante el Backend SDK.
- `NEXT_PUBLIC_URL`: URL de tu app (Vercel o localhost).
- `STRIPE_SECRET_KEY`: Para procesar pagos.
- `STRIPE_WEBHOOK_SECRET`: Para validar que los mensajes vienen de Stripe.

### 3. Webhook de Stripe

Configurar en Stripe CLI o Dashboard:

- **URL:** `https://tu-url.convex.site/stripe-webhook`
- **Eventos:** `checkout.session.completed`.

# Aprendizajes y Retos

## 🧠 Aprendizajes Clave

- Gestión de estados complejos entre múltiples servicios (Auth -> Pagos -> CMS).
- Configuración de acciones (`actions`) en Convex para interactuar con APIs externas (Clerk SDK).
- Diseño de esquemas de datos flexibles que se adaptan a configuraciones dinámicas desde un CMS.

## 🚩 Desafíos Técnicos

- **Consistencia CMS-DB:** El mayor reto fue la depuración de strings. Aprendí que Sanity puede enviar datos con comillas dobles o espacios, lo que rompe las consultas de igualdad en Convex. Se estableció la regla: **"Todo dato externo debe ser sanitizado (.trim().replace()) antes de entrar a la DB"**.
- **Stripe Webhooks:** Identificar qué eventos escuchar (ej. `checkout.session.completed`) fue un proceso de ensayo y error para asegurar que el usuario recibiera sus beneficios Pro al instante.
- **Peligro de la Deuda Técnica:** Dejar la funcionalidad de "Eliminar cuenta" para el final fue un riesgo, ya que implica permisos de admin y comunicación entre servidores que afectan la seguridad.

## 🔄 ¿Qué haría distinto?

- Implementar un sistema de "Soft Delete" para los usuarios antes de eliminarlos definitivamente.
- **Estructura Pre-definida:** En un entorno profesional, empezaría por definir un "Contrato de Datos" claro entre Sanity y Convex para evitar problemas de formato desde el inicio, en lugar de arreglarlo sobre la marcha.

## 💳 El "Cabo Suelto" de las Suscripciones

- **Aprendizaje Crítico:** Al implementar el borrado de cuenta, me di cuenta de que eliminar al usuario de Clerk y Convex es insuficiente si existe una suscripción activa en Stripe.
- **Impacto:** El usuario perdería acceso a la app, pero Stripe seguiría procesando cobros.
- **Mejora para el futuro:** Integrar `stripe.subscriptions.cancel` dentro de la acción `deleteUserAccount` antes de proceder con el borrado físico de los datos, asegurando una salida limpia y ética para el cliente.

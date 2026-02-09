# Registro de Decisiones Técnicas (ADR)

## 1. Uso de Webhooks para Sincronización

- **Decisión:** Utilizar Webhooks de Sanity para actualizar la tabla de `planSettings` en Convex.
- **Razón:** Evitamos consultar la API de Sanity en cada carga de página, mejorando el rendimiento y asegurando que los límites de tareas estén disponibles en tiempo real en la DB principal.
- **Alternativas:** Hacer fetch de Sanity directamente desde el cliente (descartado por latencia).

## 2. Normalización de Datos en el Receptor (Sanity -> Convex)

- **Decisión:** Implementar limpieza de strings (`.trim()` y `.replace()`) en las rutas HTTP de Convex.
- **Razón:** Detectamos que los datos provenientes del CMS a veces incluían comillas o espacios. Limpiarlos en Convex asegura la integridad de las búsquedas (`getPlanSettings`).

## 3. Eliminación de Cuenta en Cascada

- **Decisión:** Crear una Acción en Convex que utiliza el SDK de Clerk para borrar al usuario de ambos sistemas.
- **Razón:** Mantener la paridad de datos. Si un usuario se borra de la DB pero no de Clerk, se generan inconsistencias de autenticación.

## 4. Eliminación de cuenta en cascada (Convex + Clerk)

- **Decisión:** Implementar una acción (`action`) en Convex que invoque el SDK de Clerk para borrar el usuario antes de limpiar la base de datos.
- **Razón:** Evitar cuentas "fantasma" en Clerk que ya no tienen datos en nuestro sistema. Esto garantiza el cumplimiento de privacidad y orden en la gestión de usuarios.
- **Alternativa:** Borrar solo de la base de datos (Descartado: el usuario podría volver a loguearse y encontraría un estado inconsistente).

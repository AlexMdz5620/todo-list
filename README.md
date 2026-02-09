# Fullstack Task Manager (Práctica Académica)

Este es un proyecto de gestión de tareas con suscripciones, diseñado como práctica para dominar la sincronización de servicios externos (Webhooks) y bases de datos en tiempo real.

> ⚠️ **IMPORTANTE:** Este proyecto es **exclusivamente para fines educativos**. Aunque está desplegado y cuenta con integración de Stripe, el sistema está configurado en **Modo de Prueba (Test Mode)**. Por favor, **no utilices tarjetas de crédito reales** ni realices pagos verdaderos.

## 🚀 Stack Tecnológico

- **Frontend:** Next.js (App Router)
- **Backend & DB:** Convex (Real-time)
- **Autenticación:** Clerk
- **CMS (Planes):** Sanity
- **Pagos:** Stripe
- **Estilos:** Tailwind CSS

## 🏗️ Arquitectura General

El sistema opera como un ecosistema sincronizado:

- **Auth (Clerk):** Gestiona el acceso y perfiles. Se sincroniza con Convex mediante Webhooks.
- **CMS (Sanity):** Define la configuración de los planes (límites de tareas). Actualiza Convex vía Webhooks.
- **Pagos (Stripe):** Controla las suscripciones Pro.
- **Backend (Convex):** Actúa como el orquestador central, permitiendo crear, editar y **eliminar la cuenta del usuario** de forma integral (limpiando datos en Convex y eliminando la identidad en Clerk mediante el Backend SDK).

## 🛠️ Instalación Local

1.  Clona el repositorio.
2.  Instala dependencias: `npm install`.
3.  Configura las variables de entorno (`.env.local`) con tus llaves de Clerk, Sanity y Convex.
4.  Inicia el entorno de desarrollo de Convex: `npx convex dev`.
5.  Corre la app: `npm run dev`.

---

## 🤝 Agradecimientos

Este proyecto fue desarrollado como parte de un proceso de formación y crecimiento profesional. Un agradecimiento especial a:

- **Korian Digital Valley:** Por ser el catalizador de aprendizaje y por su labor como asociación civil sin fines de lucro dedicada a impulsar el talento tecnológico. Su visión de democratizar el acceso a la educación técnica de alto nivel ha sido fundamental para el desarrollo de este proyecto.
- **Galaxy Technology:** Por el respaldo técnico y por fomentar una cultura de excelencia en el desarrollo de software que se refleja en cada desafío superado durante este bootcamp.

Gracias por brindar las herramientas y el ecosistema necesarios para convertir líneas de código en soluciones reales.

import { defineField, defineType } from "sanity";

export const landingType = defineType({
  name: "landing",
  title: "Landing Page",
  type: "document",
  fields: [
    // --- HERO SECTION ---
    defineField({
      name: "heroBadge",
      type: "string",
      title: "Hero Badge Text",
    }),
    defineField({ name: "heroTitle", type: "string", title: "Hero Title" }),
    defineField({
      name: "heroDescription",
      type: "text",
      title: "Hero Description",
    }),

    // --- FEATURES SECTION ---
    defineField({
      name: "features",
      title: "Características",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "title", type: "string" },
            { name: "description", type: "text" },
            {
              name: "icon",
              type: "string",
              title: "Icon Name (Lucide)",
              description: "Ej: CheckCircle, Clock, Zap, Shield",
            },
          ],
        },
      ],
    }),
  ],
});

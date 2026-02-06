import { defineField, defineType } from "sanity";

export const settingsType = defineType({
  name: "settings",
  title: "Configuración Global",
  type: "document",
  fields: [
    defineField({
      name: "navLinks",
      title: "Enlaces de Navegación (Marketing)",
      description: "Enlaces que verán los usuarios no autenticados",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "label", type: "string", title: "Texto" },
            { name: "href", type: "string", title: "Ruta (ej: /pricing)" },
          ],
        },
      ],
    }),
    defineField({
      name: "footerText",
      title: "Texto del Footer",
      type: "string",
      initialValue: "All rights reserved.",
    }),
  ],
});

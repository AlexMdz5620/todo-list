import { defineField, defineType } from "sanity";

export const planType = defineType({
  name: "plan",
  title: "Planes de Precio",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", title: "Nombre del Plan" }),
    defineField({
      name: "price",
      type: "string",
      title: "Precio (ej: $9.99/mes)",
    }),
    defineField({
      name: "description",
      type: "string",
      title: "Descripción breve",
    }),
    defineField({
      name: "features",
      type: "array",
      title: "Características/Beneficios",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "isPopular",
      type: "boolean",
      title: "¿Es el plan más popular?",
      initialValue: false,
    }),
    defineField({
      name: "buttonText",
      type: "string",
      title: "Texto del Botón",
      initialValue: "Empezar ahora",
    }),

    defineField({
      name: "maxTasks",
      type: "number",
      title: "Límite de ToDo's",
      description: "Número máximo de tareas permitidas para este plan",
      validation: (Rule) => Rule.required().min(1),
    }),
  ],
});

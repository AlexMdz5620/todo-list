"use client";

import { ChangeEvent, FormEvent, useState } from "react";
import { todoFormSchema, type TodoFormData } from "@/schema/todoListSchema";

interface TodoFormProps {
  onSubmit: (todo: TodoFormData) => void;
}

export default function TodoForm({ onSubmit }: TodoFormProps) {
  const [formState, setFormState] = useState<TodoFormData>({
    title: "",
    completed: false,
  });

  const [errors, setErrors] = useState<
    Partial<Record<keyof TodoFormData, string>>
  >({});

  const validateField = (name: keyof TodoFormData, value: string | boolean) => {
    // Validar solo un campo específico
    const result = todoFormSchema.safeParse({
      ...formState,
      [name]: value,
    });

    if (!result.success) {
      const fieldError = result.error.issues.find(
        (error) => error.path[0] === name,
      );
      if (fieldError) {
        setErrors((prev) => ({ ...prev, [name]: fieldError.message }));
      } else {
        setErrors((prev) => ({ ...prev, [name]: undefined }));
      }
    } else {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;

    const newValue = name === "completed" ? value === "true" : value;

    setFormState((prev) => ({
      ...prev,
      [name]: newValue,
    }));

    // Validar el campo que cambió
    validateField(name as keyof TodoFormData, newValue);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Validar todo el formulario
    const result = todoFormSchema.safeParse(formState);
    if (!result.success) {
      // Convertir los errores de Zod a un objeto por campo
      const newErrors: Partial<Record<keyof TodoFormData, string>> = {};
      result.error.issues.forEach((error) => {
        const fieldName = error.path[0] as keyof TodoFormData;
        newErrors[fieldName] = error.message;
      });
      setErrors(newErrors);
      return;
    }

    // Si pasa la validación, llamar a onSubmit
    onSubmit(formState);
    setFormState({
      title: "",
      completed: false,
    });
    setErrors({});
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="title" className="block mb-2 text-sm font-medium">
          Tarea *
        </label>
        <input
          id="title"
          name="title"
          type="text"
          className="w-full p-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
          value={formState.title}
          onChange={handleChange}
          placeholder="Escribe tu tarea..."
        />
        {errors.title && (
          <p className="text-red-500 text-sm mt-1">{errors.title}</p>
        )}
      </div>

      <div>
        <label htmlFor="completed" className="block mb-2 text-sm font-medium">
          Estado
        </label>
        <select
          id="completed"
          name="completed"
          value={formState.completed.toString()}
          onChange={handleChange}
          className="w-full p-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
        >
          <option value="false">Pendiente</option>
          <option value="true">Completada</option>
        </select>
        {errors.completed && (
          <p className="text-red-500 text-sm mt-1">{errors.completed}</p>
        )}
      </div>

      <div className="flex justify-end space-x-2 pt-4">
        <button
          type="button"
          onClick={() => {
            setFormState({ title: "", completed: false });
            setErrors({});
          }}
          className="px-4 py-2 border rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition"
        >
          Limpiar
        </button>
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Agregar Tarea
        </button>
      </div>
    </form>
  );
}

"use client";

import { ChangeEvent, FormEvent, useState } from "react";
import { todoFormSchema, type TodoFormData } from "@/schema/todoListSchema";

interface TodoFormProps {
  onSubmit: (todo: TodoFormData) => void;
}

export default function TodoForm({ onSubmit }: TodoFormProps) {
  const [title, setTitle] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setTitle(value);

    // Validación en tiempo real
    const result = todoFormSchema.safeParse({ title: value });
    if (!result.success) {
      const titleError = result.error.issues.find(
        (error) => error.path[0] === "title",
      );
      setError(titleError ? titleError.message : null);
    } else {
      setError(null);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Validación final
    const result = todoFormSchema.safeParse({ title });
    if (!result.success) {
      const titleError = result.error.issues.find(
        (error) => error.path[0] === "title",
      );
      setError(titleError ? titleError.message : "Error de validación");
      return;
    }

    // Si pasa la validación, llamar a onSubmit
    onSubmit({ title });
    setTitle("");
    setError(null);
  };

  const handleClear = () => {
    setTitle("");
    setError(null);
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
          value={title}
          onChange={handleChange}
          placeholder="Escribe tu tarea..."
        />
        {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
      </div>

      <div className="flex justify-end space-x-2 pt-4">
        <button
          type="button"
          onClick={handleClear}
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

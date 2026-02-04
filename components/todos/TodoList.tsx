"use client";

import { ChangeEvent, FormEvent, useState } from "react";
import { type TodoList, todoFormSchema } from "@/schema/todoListSchema";
import TodoItem from "./TodoItem";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { CheckSquare, Plus } from "lucide-react";
import ProgresBar from "./ProgresBar";
import UpgradeButton from "../stripe/UpgradeButton";

export default function TodoList() {
  const [title, setTitle] = useState("");
  const [error, setError] = useState<string | null>(null);

  const user = useQuery(api.functions.auth.getCurrentUserQuery);
  const createItem = useMutation(api.functions.todo.create);
  const todos = useQuery(api.functions.todo.getAll);
  const toggleTodo = useMutation(api.functions.todo.toggle);
  const deletedTodo = useMutation(api.functions.todo.deleted);

  if (user === undefined || todos === undefined) {
    return (
      <div className="flex justify-center items-center h-40">
        <p className="animate-pulse text-muted-foreground">
          Cargando tareas...
        </p>
      </div>
    );
  }

  // Si llegamos aquí y user o todos son null, es que Clerk se desconectó
  // o estamos en medio de la redirección.
  if (!user || todos === null) return <div>Redirigiendo a sesión...</div>;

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

    // Validar todo el formulario
    const result = todoFormSchema.safeParse({ title });
    if (!result.success) {
      const titleError = result.error.issues.find(
        (error) => error.path[0] === "title",
      );
      setError(titleError ? titleError.message : "Error de validación");
      return;
    }

    // Si pasa la validación, llamar a onSubmit
    createItem({ title });
    setTitle("");
    setError(null);
  };

  const completedCount = todos
    ? todos.filter((todo) => todo.completed).length
    : 0;

  const todoLength = todos?.length;

  const hasReachedLimit = todos.length >= 5 && !user.isPro;

  return (
    <main className="container mx-auto px-4 py-8 md:px-6 md:py-12">
      <div className="mx-auto max-w-2xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            My Tasks
          </h1>
          <p className="mt-2 text-muted-foreground">
            {completedCount} of {todos ? todos.length : 0} tasks completed
          </p>
        </div>
        {/* Formulario */}
        {hasReachedLimit ? (
          <div className="flex flex-row justify-between p-4 mb-4 border border-yellow-400 bg-yellow-50 rounded-lg">
            <div className="flex flex-col">
              <p className="text-yellow-700">You&apos;ve reached the</p>
              <p className="text-yellow-700">limit of the free version!</p>
            </div>
            <UpgradeButton />
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex-col">
            <div className="mb-6 flex gap-3 ">
              <Input
                placeholder="Add a new task..."
                id="title"
                name="title"
                type="text"
                className="h-12 bg-card text-foreground placeholder:text-muted-foreground"
                value={title}
                onChange={handleChange}
              />
              <Button
                type="submit"
                // disabled={!user || !title.trim()}
                /* onClick={addTodo} */
                size="lg"
                className="h-12 px-6 cursor-pointer"
              >
                <Plus className="mr-2 h-4 w-4" />
                Add
              </Button>
            </div>

            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
          </form>
        )}
        {/* Lugar de los ToDos */}
        <div className="space-y-3">
          {todos && todos.length > 0 ? (
            todos.map((todoItem) => (
              <TodoItem
                key={todoItem._id}
                todoItem={todoItem}
                onDelete={deletedTodo}
                onToggleComplete={toggleTodo}
              />
            ))
          ) : (
            <div className="rounded-lg border border-border bg-card p-12 text-center">
              <CheckSquare className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
              <h3 className="text-lg font-medium text-foreground">
                No tasks yet
              </h3>
              <p className="mt-1 text-muted-foreground">
                Add your first task to get started
              </p>
            </div>
          )}
          {/* Barra de progreso */}
          {todos && todos.length > 0 && (
            <ProgresBar
              completedCount={completedCount}
              todoLength={todoLength}
            />
          )}
        </div>
      </div>
    </main>
  );
}

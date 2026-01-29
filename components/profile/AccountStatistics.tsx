"use client";

import { useQuery } from "convex/react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { api } from "@/convex/_generated/api";

export default function AccountStatistics() {
  const todos = useQuery(api.functions.todo.getAll);

  // Manejar estado de carga
  if (todos === undefined) {
    return (
      <Card className="mt-6 border-border bg-card">
        <CardHeader>
          <CardTitle className="text-foreground">Account Statistics</CardTitle>
          <CardDescription className="text-muted-foreground">
            Loading statistics...
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  const todoLength = todos.length;
  const todosCompleted = todos.filter((t) => t.completed).length;

  // ✅ SOLUCIÓN: Evitar división por cero
  const completionRate =
    todoLength > 0 ? ((todosCompleted / todoLength) * 100).toFixed(2) : "0.00";

  if (todos)
    return (
      <Card className="mt-6 border-border bg-card">
        <CardHeader>
          <CardTitle className="text-foreground">Account Statistics</CardTitle>
          <CardDescription className="text-muted-foreground">
            Your activity overview
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="rounded-lg bg-secondary p-4">
              <p className="text-3xl font-bold text-foreground">{todoLength}</p>
              <p className="text-sm text-muted-foreground">Total Tasks</p>
            </div>
            <div className="rounded-lg bg-secondary p-4">
              <p className="text-3xl font-bold text-foreground">
                {todosCompleted}
              </p>
              <p className="text-sm text-muted-foreground">Completed</p>
            </div>
            <div className="rounded-lg bg-secondary p-4">
              <p className="text-3xl font-bold text-foreground">
                {completionRate}%
              </p>
              <p className="text-sm text-muted-foreground">Completion Rate</p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
}

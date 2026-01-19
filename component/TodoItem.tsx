import { Id } from "@/convex/_generated/dataModel";
import type { TodoItem } from "@/schema/todoListSchema";
import { ReactMutation } from "convex/react";
import { FunctionReference } from "convex/server";

interface TodoItemProps {
  todoItem: TodoItem;
  onDelete: ReactMutation<
    FunctionReference<
      "mutation",
      "public",
      {
        _id: Id<"todo">;
      },
      {
        msg: string;
        error: unknown[];
      },
      string | undefined
    >
  >;
  onToggleComplete: ReactMutation<
    FunctionReference<
      "mutation",
      "public",
      {
        _id: Id<"todo">;
      },
      null,
      string | undefined
    >
  >;
}

export default function TodoItem({
  todoItem,
  onDelete,
  onToggleComplete,
}: TodoItemProps) {
  return (
    <div
      className={`flex items-center justify-between p-4 mb-2 rounded-lg border ${
        todoItem.completed
          ? "bg-green-50 dark:bg-green-900/20"
          : "bg-white dark:bg-gray-800"
      }`}
    >
      <div className="flex items-center space-x-3">
        <input
          type="checkbox"
          checked={todoItem.completed}
          onChange={() => onToggleComplete({ _id: todoItem._id as Id<"todo"> })}
          className="w-5 h-5"
        />
        <span
          className={`${todoItem.completed ? "line-through text-gray-500" : ""}`}
        >
          {todoItem.title}
        </span>
      </div>
      <button
        onClick={() => onDelete({ _id: todoItem._id as Id<"todo"> })}
        className="text-red-500 hover:text-red-700 hover:bg-red-100 dark:hover:bg-red-900/30 p-2 rounded-full transition"
      >
        🗑️
      </button>
    </div>
  );
}

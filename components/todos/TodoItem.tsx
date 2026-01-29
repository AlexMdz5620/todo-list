import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Id } from "@/convex/_generated/dataModel";
import type { TodoItem } from "@/schema/todoListSchema";
import { ReactMutation } from "convex/react";
import { FunctionReference } from "convex/server";
import { Trash2 } from "lucide-react";

interface TodoItemProps {
  todoItem: TodoItem;
  onDelete: ReactMutation<
    FunctionReference<
      "mutation",
      "public",
      {
        _id: Id<"todos">;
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
        _id: Id<"todos">;
      },
      {
        msg: string;
        error: unknown[];
      },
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
    <div className="group flex items-center gap-4 rounded-lg border border-border bg-card p-4 transition-colors hover:bg-accent">
      <Checkbox
        checked={todoItem.completed}
        onCheckedChange={() =>
          onToggleComplete({ _id: todoItem._id as Id<"todos"> })
        }
        className="h-5 w-5 cursor-pointer"
      />
      <span
        className={`flex-1 text-foreground transition-all ${
          todoItem.completed ? "text-muted-foreground line-through" : ""
        }`}
      >
        {todoItem.title}
      </span>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => onDelete({ _id: todoItem._id as Id<"todos"> })}
        className="h-8 w-8 opacity-0  group-hover:opacity-100 cursor-pointer hover:bg-black/50 transition-all duration-300"
      >
        <Trash2 className="h-4 w-4 text-destructive" />
      </Button>
    </div>
  );
}

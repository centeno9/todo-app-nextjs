"use client";
import { deleteTodo, updateTodo } from "@/app/todo/action";
import { Todo } from "@/interfaces/Todo";
import { cn } from "@/lib/utils";
import { useTransition } from "react";

function TodoItem({ todo }: { todo: Todo }) {
  const [isPending, startTransition] = useTransition();

  const toggleStatus = () => {
    startTransition(async () => {
      await updateTodo(todo._id, { isCompleted: !todo.isCompleted });
    });
  };

  const handleDelete = () => {
    startTransition(async () => {
      await deleteTodo(todo._id);
    });
  };

  return (
    <li
      className={cn(
        "group flex w-full items-center justify-between gap-4 rounded-md border p-4",
        todo.isCompleted && "opacity-60"
      )}
    >
      <div className="space-y-1">
        <h2 className="text-lg font-semibold leading-tight">{todo.title}</h2>
        {todo.description && (
          <p className="text-sm text-gray-400 dark:text-gray-500">{todo.description}</p>
        )}
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={toggleStatus}
          disabled={isPending}
          className="rounded-md border px-3 py-2 text-sm font-medium transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50 dark:hover:bg-zinc-800"
        >
          {todo.isCompleted ? "Mark undone" : "Mark done"}
        </button>
        <button
          onClick={handleDelete}
          disabled={isPending}
          className="rounded-md border border-red-500 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-red-400 dark:text-red-300 dark:hover:bg-red-950/40"
        >
          Delete
        </button>
      </div>
    </li>
  );
}

export default TodoItem;

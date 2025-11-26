"use server";

import { Todo } from "@/interfaces/Todo";
import { create, remove, update } from "@/lib/todos/data";

export async function updateTodo(id: string, updateData: Partial<Omit<Todo, "_id">>) {
  return update(id, updateData);
}

export async function createTodo(formData: FormData) {
  const title = formData.get("title")?.toString().trim() ?? "";
  const description = formData.get("description")?.toString().trim();

  if (!title) {
    throw new Error("Title is required");
  }

  return create({
    title,
    description: description ? description : undefined,
  });
}

export async function deleteTodo(id: string) {
  return remove(id);
}

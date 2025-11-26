import { Todo } from "@/interfaces/Todo";
import { revalidatePath } from "next/cache";

const API_URL = `${process.env.API_URL}`;

export async function fetchTodos(): Promise<Todo[]> {
  const res = await fetch(`${API_URL}/todo`, {
    cache: "no-store",
  });

  const data: Todo[] = await res.json();

  return data;
}

export async function update(
  id: string,
  updateData: Partial<Omit<Todo, "_id">>
) {
  const res = await fetch(`${API_URL}/todo/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updateData),
  });

  if (!res.ok) throw new Error("error updating todo item");

  const data = await res.json();

  revalidatePath("/");

  return data;
}

export async function create(payload: { title: string; description?: string }) {
  const res = await fetch(`${API_URL}/todo`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error("error creating todo item");

  const data = await res.json();

  revalidatePath("/");

  return data;
}

export async function remove(id: string) {
  const res = await fetch(`${API_URL}/todo/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) throw new Error("error deleting todo item");

  revalidatePath("/");

  return true;
}

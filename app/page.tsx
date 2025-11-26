import CreateTodoForm from "@/components/CreateTodoForm";
import TodoItem from "@/components/TodoItem";
import { fetchTodos } from "../lib/todos/data";

export default async function Home() {
  const todos = await fetchTodos();

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between bg-white px-6 py-16 dark:bg-black sm:px-16">
        <div className="w-full space-y-6">
          <header className="space-y-2">
            <p className="text-xs uppercase tracking-wide text-gray-500">Todo</p>
            <h1 className="text-3xl font-semibold">Quick tasks</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Add tasks and mark them done or delete them.
            </p>
          </header>

          <CreateTodoForm />

          <ul className="flex w-full flex-col gap-3">
            {todos.length === 0 ? (
              <li className="rounded-md border border-dashed p-4 text-sm text-gray-500">
                No tasks yet. Add your first one above.
              </li>
            ) : (
              todos.map((todo) => <TodoItem key={todo._id} todo={todo} />)
            )}
          </ul>
        </div>
      </main>
    </div>
  );
}

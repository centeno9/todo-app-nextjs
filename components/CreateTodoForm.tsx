import { createTodo } from "@/app/todo/action";

export default function CreateTodoForm() {
  return (
    <form
      action={createTodo}
      className="w-full rounded-md border bg-white/60 p-4 shadow-sm dark:bg-zinc-900/60"
    >
      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <label htmlFor="title" className="text-sm font-medium text-gray-700 dark:text-gray-200">
            Title
          </label>
          <input
            id="title"
            name="title"
            required
            minLength={3}
            maxLength={50}
            placeholder="Add a todo…"
            className="rounded-md border px-3 py-2 text-sm shadow-sm focus:border-black focus:outline-none dark:bg-zinc-900"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label
            htmlFor="description"
            className="text-sm font-medium text-gray-700 dark:text-gray-200"
          >
            Description (optional)
          </label>
          <input
            id="description"
            name="description"
            placeholder="Extra details"
            className="rounded-md border px-3 py-2 text-sm shadow-sm focus:border-black focus:outline-none dark:bg-zinc-900"
          />
        </div>
        <button
          type="submit"
          className="inline-flex w-fit items-center justify-center rounded-md bg-black px-4 py-2 text-sm font-semibold text-white transition hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200"
        >
          Add todo
        </button>
      </div>
    </form>
  );
}

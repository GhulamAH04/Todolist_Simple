"use client";

import {Todo} from "../lib/types";

export default function TodoItem({
  todo,
  onToggle,
  onDelete,
  onEdit,
  labels,
}: {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, nextTitle: string) => void;
  labels: {
    delete: string;
    toggleAria: string;
    deleteAria: string;
  };
}) {
  return (
    <li className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur">
      <button
        onClick={() => onToggle(todo.id)}
        className={[
          "h-5 w-5 rounded border transition",
          todo.completed
            ? "border-sky-400 bg-sky-400/80"
            : "border-white/20 bg-transparent hover:border-white/40",
        ].join(" ")}
        aria-label={labels.toggleAria}
      />
      <input
        className={[
          "w-full bg-transparent outline-none text-sm md:text-base",
          todo.completed ? "line-through text-white/50" : "text-white",
        ].join(" ")}
        value={todo.title}
        onChange={(e) => onEdit(todo.id, e.target.value)}
      />
      <button
        onClick={() => onDelete(todo.id)}
        className="rounded-lg px-3 py-1 text-xs text-white/70 hover:bg-white/10 hover:text-white transition opacity-0 group-hover:opacity-100"
        aria-label={labels.deleteAria}>
        {labels.delete}
      </button>
    </li>
  );
}

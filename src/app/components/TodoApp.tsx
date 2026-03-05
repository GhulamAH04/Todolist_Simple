"use client";

import {useEffect, useMemo, useState} from "react";
import {loadTodos, saveTodos} from "../lib/storage";
import {Todo} from "../lib/types";
import TodoItem from "./TodoItem";
import TodoStats from "./TodoStats";
import {dict, Lang} from "../lib/i18n";

type Filter = "all" | "active" | "done";
type Sort = "newest" | "oldest";

function uid() {
  return crypto?.randomUUID?.() ?? `${Date.now()}_${Math.random()}`;
}

const LANG_KEY = "todolist_lang_v1";

export default function TodoApp() {
  /**
   * ✅ Hydration-safe defaults:
   * - Server and first client render MUST match.
   * - So we start with stable defaults, then load from localStorage after mount.
   */
  const [mounted, setMounted] = useState(false);

  const [todos, setTodos] = useState<Todo[]>([]); // default stable
  const [lang, setLang] = useState<Lang>("en"); // default stable

  const t = dict[lang];

  const [input, setInput] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [sort, setSort] = useState<Sort>("newest");
  const [query, setQuery] = useState("");

  // ✅ Load persisted state AFTER mount (prevents hydration mismatch)
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);

    // load todos
    const savedTodos = loadTodos();
    setTodos(savedTodos);

    // load lang
    const savedLang = localStorage.getItem(LANG_KEY) as Lang | null;
    if (savedLang === "en" || savedLang === "ja") setLang(savedLang);
  }, []);

  // ✅ Persist todos (only after mounted, so we don't overwrite before loading)
  useEffect(() => {
    if (!mounted) return;
    saveTodos(todos);
  }, [todos, mounted]);

  // ✅ Persist language
  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem(LANG_KEY, lang);
  }, [lang, mounted]);

  const total = todos.length;
  const done = todos.filter((x) => x.completed).length;

  const visibleTodos = useMemo(() => {
    let list = [...todos];

    if (filter === "active") list = list.filter((x) => !x.completed);
    if (filter === "done") list = list.filter((x) => x.completed);

    const q = query.trim().toLowerCase();
    if (q) list = list.filter((x) => x.title.toLowerCase().includes(q));

    list.sort((a, b) =>
      sort === "newest" ? b.createdAt - a.createdAt : a.createdAt - b.createdAt,
    );

    return list;
  }, [todos, filter, sort, query]);

  function addTodo() {
    const title = input.trim();
    if (!title) return;

    const next: Todo = {
      id: uid(),
      title,
      completed: false,
      createdAt: Date.now(),
    };

    setTodos((prev) => [next, ...prev]);
    setInput("");
  }

  function toggleTodo(id: string) {
    setTodos((prev) =>
      prev.map((x) => (x.id === id ? {...x, completed: !x.completed} : x)),
    );
  }

  function deleteTodo(id: string) {
    setTodos((prev) => prev.filter((x) => x.id !== id));
  }

  function editTodo(id: string, nextTitle: string) {
    setTodos((prev) =>
      prev.map((x) => (x.id === id ? {...x, title: nextTitle} : x)),
    );
  }

  function clearDone() {
    setTodos((prev) => prev.filter((x) => !x.completed));
  }

  /**
   * Optional: if you want ZERO flicker (no momentary EN before JA),
   * you can render a lightweight skeleton until mounted.
   */
  if (!mounted) {
    return (
      <div className="mx-auto w-full max-w-3xl space-y-6">
        <div className="h-10 w-44 rounded-xl bg-white/10" />
        <div className="grid gap-3 md:grid-cols-3">
          <div className="h-24 rounded-2xl bg-white/5 border border-white/10" />
          <div className="h-24 rounded-2xl bg-white/5 border border-white/10" />
          <div className="h-24 rounded-2xl bg-white/5 border border-white/10" />
        </div>
        <div className="h-72 rounded-2xl bg-white/5 border border-white/10" />
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6">
      <header className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <h1 className="text-2xl md:text-3xl font-semibold text-white">
              {t.appTitle}
            </h1>
            <p className="text-sm text-white/60">{t.subtitle}</p>
          </div>

          {/* Language switcher */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setLang("en")}
              className={[
                "rounded-xl px-3 py-2 text-sm transition",
                lang === "en"
                  ? "bg-white text-black"
                  : "bg-white/10 text-white/80 hover:bg-white/15",
              ].join(" ")}>
              EN
            </button>
            <button
              onClick={() => setLang("ja")}
              className={[
                "rounded-xl px-3 py-2 text-sm transition",
                lang === "ja"
                  ? "bg-white text-black"
                  : "bg-white/10 text-white/80 hover:bg-white/15",
              ].join(" ")}>
              日本語
            </button>
          </div>
        </div>
      </header>

      <TodoStats
        total={total}
        done={done}
        labels={{total: t.total, completed: t.completed, progress: t.progress}}
      />

      <div className="rounded-2xl border border-white/10 bg-white/5 p-4 space-y-4">
        {/* add */}
        <div className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") addTodo();
            }}
            placeholder={t.inputPlaceholder}
            className="w-full rounded-xl bg-black/20 px-4 py-3 text-white placeholder:text-white/40 outline-none ring-1 ring-white/10 focus:ring-2 focus:ring-sky-400/60"
          />
          <button
            onClick={addTodo}
            className="rounded-xl px-4 py-3 font-medium text-[#050B1B] bg-sky-400 hover:bg-sky-300 transition">
            {t.add}
          </button>
        </div>

        {/* controls */}
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {(["all", "active", "done"] as Filter[]).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={[
                  "rounded-xl px-3 py-2 text-sm transition",
                  filter === f
                    ? "bg-white text-black"
                    : "bg-white/10 text-white/80 hover:bg-white/15",
                ].join(" ")}>
                {f === "all" ? t.all : f === "active" ? t.active : t.done}
              </button>
            ))}

            <button
              onClick={clearDone}
              className="rounded-xl px-3 py-2 text-sm bg-white/10 text-white/80 hover:bg-white/15 transition">
              {t.clearCompleted}
            </button>
          </div>

          <div className="flex gap-2">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full md:w-56 rounded-xl bg-black/20 px-3 py-2 text-white placeholder:text-white/40 outline-none ring-1 ring-white/10 focus:ring-2 focus:ring-white/30"
            />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="rounded-xl bg-black/20 px-3 py-2 text-white outline-none ring-1 ring-white/10 focus:ring-2 focus:ring-white/30">
              <option value="newest">{t.newest}</option>
              <option value="oldest">{t.oldest}</option>
            </select>
          </div>
        </div>

        {/* list */}
        <ul className="space-y-2">
          {visibleTodos.length === 0 ? (
            <div className="rounded-xl border border-white/10 bg-black/10 p-6 text-center text-white/60">
              {t.empty}
            </div>
          ) : (
            visibleTodos.map((x) => (
              <TodoItem
                key={x.id}
                todo={x}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onEdit={editTodo}
                labels={{
                  delete: t.delete,
                  toggleAria: t.toggleTask,
                  deleteAria: t.deleteTask,
                }}
              />
            ))
          )}
        </ul>
      </div>

      <footer className="text-xs text-white/40">{t.tip}</footer>
    </div>
  );
}

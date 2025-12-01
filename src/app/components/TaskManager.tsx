"use client";
import { useEffect, useMemo, useState } from "react";

type Category = string;
type FilterType = "all" | Category;
type CategoryItem = { key: Category; label: string; builtIn?: boolean };
type Task = {
  id: string;
  title: string;
  category: Category;
  done: boolean;
  createdAt: number;
};

const DEFAULT_CATEGORIES: CategoryItem[] = [
  { key: "work", label: "Work", builtIn: true },
  { key: "health", label: "Health", builtIn: true },
  { key: "personal", label: "Personal", builtIn: true },
  { key: "goal", label: "Goal", builtIn: true },
];

const STORAGE_KEY = "manifestwishespro_tasks";
const CATEGORY_STORAGE_KEY = "manifestwishespro_categories";

export default function TaskManager() {
  // Categories state (with localStorage persistence)
  const [categories, setCategories] = useState<CategoryItem[]>(DEFAULT_CATEGORIES);

  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<FilterType>("all");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<Category>("work");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editCategory, setEditCategory] = useState<Category>("work");
  const [mounted, setMounted] = useState(false);
  const [initialized, setInitialized] = useState(false);

  // Persist tasks only after initial load has completed to avoid overwriting
  useEffect(() => {
    if (!initialized) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {}
  }, [tasks, initialized]);

  // Persist categories only after initial load has completed
  useEffect(() => {
    if (!initialized) return;
    try {
      localStorage.setItem(CATEGORY_STORAGE_KEY, JSON.stringify(categories));
    } catch {}
  }, [categories, initialized]);

  useEffect(() => {
    // Schedule state update on the next animation frame to avoid
    // synchronous setState in the effect body and prevent cascading renders
    const id = window.requestAnimationFrame(() => {
      setMounted(true);
    });
    return () => {
      window.cancelAnimationFrame(id);
    };
  }, []);

  // Load persisted state after mount to avoid SSR/client hydration mismatches
  useEffect(() => {
    let nextCategories: CategoryItem[] | null = null;
    let nextTasks: Task[] | null = null;

    try {
      const rawCats = localStorage.getItem(CATEGORY_STORAGE_KEY);
      if (rawCats) {
        const parsedCats = JSON.parse(rawCats);
        if (Array.isArray(parsedCats)) {
          nextCategories = parsedCats as CategoryItem[];
        }
      }
    } catch {}

    try {
      const rawTasks = localStorage.getItem(STORAGE_KEY);
      if (rawTasks) {
        const parsedTasks = JSON.parse(rawTasks);
        if (Array.isArray(parsedTasks)) {
          nextTasks = parsedTasks as Task[];
        }
      }
    } catch {}

    const id = window.requestAnimationFrame(() => {
      if (nextCategories) setCategories(nextCategories);
      if (nextTasks) setTasks(nextTasks);
      setInitialized(true);
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  const filtered = useMemo(() => {
    const list = filter === "all" ? tasks : tasks.filter(t => t.category === filter);
    return list.sort((a, b) => b.createdAt - a.createdAt);
  }, [tasks, filter]);

  const totalCount = tasks.length;
  const completedCount = tasks.filter(t => t.done).length;

  const clearAll = () => {
    if (tasks.length === 0) return;
    const ok = window.confirm("Clear all tasks?");
    if (!ok) return;
    setTasks([]);
  };

  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilter(e.target.value as FilterType);
  };

  const addTask = () => {
    const trimmed = title.trim();
    if (!trimmed) return;
    const newTask: Task = {
      id: crypto.randomUUID(),
      title: trimmed,
      category,
      done: false,
      createdAt: Date.now(),
    };
    setTasks(prev => [newTask, ...prev]);
    setTitle("");
  };

  const toggleDone = (id: string) => {
    setTasks(prev => prev.map(t => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const removeTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const startEdit = (task: Task) => {
    setEditingId(task.id);
    setEditTitle(task.title);
    setEditCategory(task.category);
  };

  const saveEdit = () => {
    if (!editingId) return;
    const trimmed = editTitle.trim();
    if (!trimmed) return;
    setTasks(prev => prev.map(t => (t.id === editingId ? { ...t, title: trimmed, category: editCategory } : t)));
    setEditingId(null);
    setEditTitle("");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditTitle("");
  };

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h1 className="text-lg font-semibold text-gray-900">Task Manager</h1>
        </div>
        <button
          type="button"
          onClick={clearAll}
          className="inline-flex items-center gap-1.5 rounded-full bg-red-500 px-3 py-1.5 text-sm font-medium text-white shadow-sm transition hover:bg-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-red-300"
        >
          Clear
        </button>
      </div>
      <div className="mt-1 text-sm text-manifestie-text-light">All: {totalCount} · Completed: {completedCount}</div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-2">
          <span className="text-sm text-manifestie-text-light">Filter:</span>
          <select
            value={filter}
            onChange={handleFilterChange}
            className="rounded-lg border border-gray-200 bg-white/80 px-2.5 py-1.5 text-sm transition focus:bg-white focus:outline-none focus:ring-2 focus:ring-manifestie-purple-accent"
          >
            <option value="all">All</option>
            {categories.map(c => (
              <option key={c.key} value={c.key}>{c.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Add Task Form */}
      <div className="mt-4 rounded-xl border border-white/60 bg-white/75 p-4 shadow-xl backdrop-blur-md ring-1 ring-white/40">
        <h2 className="mb-2 text-sm font-semibold text-gray-700">Add Task</h2>
        <div className="flex flex-wrap items-center gap-2">
          <input
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Task title"
            className="min-w-[220px] flex-1 rounded-lg border border-gray-200 bg-white/80 px-3 py-2 text-sm transition focus:bg-white focus:outline-none focus:ring-2 focus:ring-manifestie-purple-accent"
          />
          <select
            value={category}
            onChange={e => setCategory(e.target.value as Category)}
            className="rounded-lg border border-gray-200 bg-white/80 px-2.5 py-2 text-sm transition focus:bg-white focus:outline-none focus:ring-2 focus:ring-manifestie-purple-accent"
          >
            {categories.map(c => (
              <option key={c.key} value={c.key}>{c.label}</option>
            ))}
          </select>
          <button
            onClick={addTask}
            className="rounded-full bg-manifestie-purple-accent px-3 py-2 text-sm font-medium text-white shadow-sm transition hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-manifestie-purple-accent/40"
          >
            Add
          </button>
        </div>
      </div>

      {/* Task List */}
      <div className="mt-4 grid grid-cols-1 gap-3">
        {!mounted ? (
          <div className="rounded-xl border border-white/60 bg-white/80 p-3 shadow-md backdrop-blur-md ring-1 ring-white/40">
            <div className="animate-pulse space-y-2">
              <div className="h-4 w-2/3 rounded bg-gray-200"></div>
              <div className="h-3 w-1/3 rounded bg-gray-200"></div>
            </div>
          </div>
        ) : filtered.length === 0 ? (
          <p className="text-sm text-manifestie-text-light">No tasks yet. Add one above.</p>
        ) : (
        filtered.map(task => (
          <div key={task.id} className="rounded-xl border border-white/60 bg-white/80 p-3 shadow-md backdrop-blur-md ring-1 ring-white/40">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => toggleDone(task.id)}
                  className="h-4 w-4 rounded border-gray-300"
                />
                {editingId === task.id ? (
                  <input
                    value={editTitle}
                    onChange={e => setEditTitle(e.target.value)}
                    className="min-w-[150px] rounded-lg border border-gray-200 bg-white/80 px-2 py-1 text-sm transition focus:bg-white focus:outline-none focus:ring-2 focus:ring-manifestie-purple-accent"
                  />
                ) : (
                  <span className={`text-sm ${task.done ? "line-through text-manifestie-text-light" : "text-manifestie-text-dark"}`}>{task.title}</span>
                )}
              </div>
              <span className="rounded-lg border border-gray-200 bg-white/80 px-2 py-1 text-xs text-gray-700">
                {categories.find(c => c.key === task.category)?.label}
              </span>
            </div>

            <div className="mt-2 flex items-center gap-2">
              {editingId === task.id ? (
                <>
                  <select
                    value={editCategory}
                    onChange={e => setEditCategory(e.target.value as Category)}
                    className="rounded-lg border border-gray-200 bg-white/80 px-2 py-1 text-sm transition focus:bg-white focus:outline-none focus:ring-2 focus:ring-manifestie-purple-accent"
                  >
                    {categories.map(c => (
                      <option key={c.key} value={c.key}>{c.label}</option>
                    ))}
                  </select>
                  <button onClick={saveEdit} className="inline-flex items-center rounded-full border border-gray-200 bg-white/80 px-2.5 py-1 text-sm shadow-sm transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-gray-300">Save</button>
                  <button onClick={cancelEdit} className="inline-flex items-center rounded-full border border-gray-200 bg-white/80 px-2.5 py-1 text-sm shadow-sm transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-gray-300">Cancel</button>
                </>
              ) : (
                <>
                  <button onClick={() => startEdit(task)} className="inline-flex items-center rounded-full border border-gray-200 bg-white/80 px-2.5 py-1 text-sm shadow-sm transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-gray-300">Edit</button>
                  <button onClick={() => removeTask(task.id)} className="inline-flex items-center rounded-full border border-gray-200 bg-white/80 px-2.5 py-1 text-sm text-red-700 shadow-sm transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-red-300">Delete</button>
                </>
              )}
            </div>
          </div>
        ))
        )}
      </div>
    </div>
  );
}
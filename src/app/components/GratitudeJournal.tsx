"use client";
import { useEffect, useMemo, useState } from "react";

type Period = "daily" | "weekly" | "monthly";
type WeeklyEntry = {
  win: string;
  emotion: string;
  grateful: string;
  smile: string;
};

const STORAGE_KEY = "manifestwishespro_gratitude_entries";

function getISOWeek(date: Date) {
  const target = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = target.getUTCDay() || 7;
  target.setUTCDate(target.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(target.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil(((target.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  return `${target.getUTCFullYear()}-W${String(weekNo).padStart(2, "0")}`;
}

function getPeriodKey(period: Period, now = new Date()) {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  if (period === "daily") return `daily:${y}-${m}-${d}`;
  if (period === "weekly") return `weekly:${getISOWeek(now)}`;
  return `monthly:${y}-${m}`;
}

function labelForPeriod(period: Period) {
  if (period === "daily") return "today";
  if (period === "weekly") return "this week";
  return "this month";
}

export default function GratitudeJournal() {
  const [period, setPeriod] = useState<Period>("daily");
  const [text, setText] = useState("");
  const [weekly, setWeekly] = useState<WeeklyEntry>({ win: "", emotion: "", grateful: "", smile: "" });
  const [saved, setSaved] = useState(false);
  const [mounted, setMounted] = useState(false);

  const periodKey = useMemo(() => getPeriodKey(period), [period]);

  // Mark mounted asynchronously to avoid cascading render diagnostics
  useEffect(() => {
    const id = window.requestAnimationFrame(() => setMounted(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  // Load current entry after mount and whenever period changes
  useEffect(() => {
    let nextText: string | null = null;
    let nextWeekly: WeeklyEntry | null = null;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const data = JSON.parse(raw) as Record<string, unknown> | null;
        if (data && typeof data === "object") {
          const val = data[periodKey];
          if (period === "weekly") {
            if (val && typeof val === "object") {
              const obj = val as Partial<WeeklyEntry>;
              nextWeekly = {
                win: obj.win ?? "",
                emotion: obj.emotion ?? "",
                grateful: obj.grateful ?? "",
                smile: obj.smile ?? "",
              };
            } else if (typeof val === "string") {
              // Backward-compat: if a single string was stored, put it in "grateful"
              nextWeekly = { win: "", emotion: "", grateful: val, smile: "" };
            } else {
              nextWeekly = { win: "", emotion: "", grateful: "", smile: "" };
            }
          } else {
            nextText = (typeof val === "string" ? val : "") ?? "";
          }
        }
      }
    } catch {}
    const id = window.requestAnimationFrame(() => {
      if (period === "weekly") {
        if (nextWeekly) setWeekly(nextWeekly);
      } else {
        if (nextText != null) setText(nextText);
      }
    });
    return () => window.cancelAnimationFrame(id);
  }, [periodKey]);

  const handleSave = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const data = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
      if (period === "weekly") {
        data[periodKey] = {
          win: weekly.win.trim(),
          emotion: weekly.emotion.trim(),
          grateful: weekly.grateful.trim(),
          smile: weekly.smile.trim(),
        } satisfies WeeklyEntry;
      } else {
        data[periodKey] = text.trim();
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      setSaved(true);
      window.setTimeout(() => setSaved(false), 1500);
    } catch {}
  };

  const handleClear = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const data = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
      delete data[periodKey];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {}
    if (period === "weekly") {
      setWeekly({ win: "", emotion: "", grateful: "", smile: "" });
    } else {
      setText("");
    }
  };

  return (
    <div className="rounded-2xl border border-white/60 bg-white/75 p-6 shadow-xl backdrop-blur-md ring-1 ring-white/40">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-gray-900">{period === "weekly" ? "Weekly Reflection" : "Gratitude Journal"}</h2>
        <div className="flex items-center gap-2">
          <button
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 rounded-full bg-green-500 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-green-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-green-300"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-4 w-4"><path d="M5 12l4 4L19 6" strokeWidth="1.5"/></svg>
            Save
          </button>
          <button
            onClick={handleClear}
            className="inline-flex items-center gap-1.5 rounded-full bg-red-500 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-red-300"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-4 w-4"><path d="M3 6h18M8 6V4h8v2m-1 14H8a2 2 0 01-2-2V8h12v10a2 2 0 01-2 2z" strokeWidth="1.5"/></svg>
            Clear
          </button>
        </div>
      </div>

      {/* Segmented control */}
      <div className="mt-4 flex items-center gap-3">
        <div className="flex rounded-full border border-gray-200 bg-white/60 p-1 shadow-sm">
          {(["daily", "weekly", "monthly"] as Period[]).map(p => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm transition ${period === p ? "bg-white text-gray-900 shadow" : "text-gray-700 hover:bg-white/70"}`}
            >
              {p === "daily" && (<span role="img" aria-label="Daily">📒</span>)}
              {p === "weekly" && (<span role="img" aria-label="Weekly">🗓️</span>)}
              {p === "monthly" && (<span role="img" aria-label="Monthly">📅</span>)}
              <span className="ml-1 capitalize">{p}</span>
            </button>
          ))}
        </div>
      </div>

      {period !== "weekly" ? (
        <>
          <h3 className="mt-6 text-lg font-semibold text-gray-900">What are you grateful for {labelForPeriod(period)}?</h3>
          <div className="mt-3">
            {!mounted ? (
              <div className="rounded-xl border border-white/60 bg-white/80 p-4 shadow-md">
                <div className="animate-pulse space-y-2">
                  <div className="h-5 w-3/4 rounded bg-gray-200"></div>
                  <div className="h-4 w-1/2 rounded bg-gray-200"></div>
                </div>
              </div>
            ) : (
              <textarea
                value={text}
                onChange={e => setText(e.target.value)}
                placeholder={`Write about what you're grateful for ${labelForPeriod(period)}...`}
                rows={8}
                className="w-full rounded-xl border border-gray-200 bg-white/80 p-4 text-sm shadow-manifestie-card-shadow focus:bg-white focus:outline-none focus:ring-2 focus:ring-manifestie-purple-accent"
              />
            )}
          </div>
        </>
      ) : (
        <div className="mt-4 space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">What was your biggest win/accomplishment this week?</h3>
            <textarea
              value={weekly.win}
              onChange={e => setWeekly(prev => ({ ...prev, win: e.target.value }))}
              placeholder="Describe your biggest win or accomplishment..."
              rows={5}
              className="mt-2 w-full rounded-xl border border-gray-200 bg-white/80 p-4 text-sm shadow-manifestie-card-shadow focus:bg-white focus:outline-none focus:ring-2 focus:ring-manifestie-purple-accent"
            />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">What positive emotion did you feel most strongly this week, and why?</h3>
            <textarea
              value={weekly.emotion}
              onChange={e => setWeekly(prev => ({ ...prev, emotion: e.target.value }))}
              placeholder="Share the positive emotion and the reason behind it..."
              rows={5}
              className="mt-2 w-full rounded-xl border border-gray-200 bg-white/80 p-4 text-sm shadow-manifestie-card-shadow focus:bg-white focus:outline-none focus:ring-2 focus:ring-manifestie-purple-accent"
            />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">What are you most grateful for this week?</h3>
            <textarea
              value={weekly.grateful}
              onChange={e => setWeekly(prev => ({ ...prev, grateful: e.target.value }))}
              placeholder="Write what you’re most grateful for this week..."
              rows={5}
              className="mt-2 w-full rounded-xl border border-gray-200 bg-white/80 p-4 text-sm shadow-manifestie-card-shadow focus:bg-white focus:outline-none focus:ring-2 focus:ring-manifestie-purple-accent"
            />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Who brought a smile to your face this week, and how?</h3>
            <textarea
              value={weekly.smile}
              onChange={e => setWeekly(prev => ({ ...prev, smile: e.target.value }))}
              placeholder="Mention the person(s) and how they made you smile..."
              rows={5}
              className="mt-2 w-full rounded-xl border border-gray-200 bg-white/80 p-4 text-sm shadow-manifestie-card-shadow focus:bg-white focus:outline-none focus:ring-2 focus:ring-manifestie-purple-accent"
            />
          </div>
        </div>
      )}

      {saved && (
        <p className="mt-2 text-sm text-green-700">Saved!</p>
      )}
    </div>
  );
}
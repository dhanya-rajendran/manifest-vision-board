"use client";
import { useEffect, useMemo, useRef, useState } from "react";

type Mode = "focus" | "break";
const FOCUS_PRESETS = [10, 25, 30, 45, 50, 60, 90];
const BREAK_PRESETS = [5, 10, 15, 20];

function formatClock(totalSeconds: number) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function FocusTimer() {
  const [mounted, setMounted] = useState(false);
  const [mode, setMode] = useState<Mode>("focus");
  const [minutes, setMinutes] = useState(25);
  const [running, setRunning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(() => 25 * 60);
  const tickRef = useRef<number | null>(null);
  const [startIcon, setStartIcon] = useState<"play" | "bolt" | "sparkle">("play");

  const todayStr = useMemo(() => {
    const now = new Date();
    return new Intl.DateTimeFormat(undefined, {
      weekday: "long",
      year: "numeric",
      month: "short",
      day: "2-digit",
    }).format(now);
  }, []);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setMounted(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  // Update defaults when switching modes (defer updates to avoid cascading renders)
  useEffect(() => {
    const defaultMinutes = mode === "focus" ? 25 : 5;
    const id = window.requestAnimationFrame(() => {
      setMinutes(defaultMinutes);
      setSecondsLeft(defaultMinutes * 60);
      setRunning(false);
    });
    return () => window.cancelAnimationFrame(id);
  }, [mode]);

  useEffect(() => {
    if (!running) return;
    tickRef.current = window.setInterval(() => {
      setSecondsLeft(prev => {
        if (prev <= 1) {
          window.clearInterval(tickRef.current!);
          tickRef.current = null;
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => {
      if (tickRef.current) {
        window.clearInterval(tickRef.current);
        tickRef.current = null;
      }
    };
  }, [running]);

  const setPreset = (m: number) => {
    setMinutes(m);
    setSecondsLeft(m * 60);
    setRunning(false);
  };

  const handleStart = () => {
    if (secondsLeft <= 0) {
      setSecondsLeft(minutes * 60);
    }
    setRunning(true);
  };

  const handleReset = () => {
    setRunning(false);
    setSecondsLeft(minutes * 60);
  };

  const handleSlider = (e: React.ChangeEvent<HTMLInputElement>) => {
    const m = Number(e.target.value);
    setMinutes(m);
    setSecondsLeft(m * 60);
    setRunning(false);
  };

  const presets = mode === "focus" ? FOCUS_PRESETS : BREAK_PRESETS;

  const renderIcon = () => {
    if (startIcon === "bolt") {
      return (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4"><path d="M13 3L4 14h7l-1 7 9-11h-7l1-7z"/></svg>);
    }
    if (startIcon === "sparkle") {
      return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
          <path d="M12 2l1.8 4.6L18 8l-4.2 1.4L12 14l-1.8-4.6L6 8l4.2-1.4L12 2z"/>
        </svg>
      );
    }
    return (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4"><path d="M8 5v14l11-7-11-7z"/></svg>);
  };

  return (
    <div className="rounded-2xl border border-white/60 bg-white/75 p-6 shadow-xl backdrop-blur-md ring-1 ring-white/40">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-gray-900">Focus Timer</h2>
        <span className="text-sm text-manifestie-text-light">{mounted ? todayStr : ""}</span>
      </div>

      {/* Mode toggle */}
      <div className="mt-4">
        <div className="inline-flex rounded-full border border-gray-300 bg-white/70 p-1 shadow-sm">
          {(["focus", "break"] as Mode[]).map(m => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`rounded-full px-4 py-1.5 text-sm ${mode === m ? "bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow" : "text-gray-700 hover:bg-white"}`}
            >
              {m === "focus" ? "Focus" : "Break"}
            </button>
          ))}
        </div>
      </div>

      {/* Preset chips */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {presets.map(p => (
          <button
            key={p}
            onClick={() => setPreset(p)}
            className={`rounded-full px-3 py-1.5 text-sm shadow-sm transition ${minutes === p ? "bg-gradient-to-r from-purple-600 to-pink-500 text-white" : "border border-gray-300 bg-white/80 text-gray-800 hover:bg-white"}`}
          >
            {p}m
          </button>
        ))}
      </div>

      {/* Current minutes controls */}
      <div className="mt-6 flex items-center gap-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setPreset(Math.max(1, minutes - 1))}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gray-300 bg-white/80 text-xl text-gray-700 hover:bg-white"
            aria-label="Decrease minutes"
          >
            –
          </button>
          <div className="text-5xl font-bold text-gray-900">{minutes}</div>
          <button
            onClick={() => setPreset(Math.min(120, minutes + 1))}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gray-300 bg-white/80 text-xl text-gray-700 hover:bg-white"
            aria-label="Increase minutes"
          >
            +
          </button>
        </div>
        <div className="text-sm text-gray-600">minutes</div>
      </div>

      {/* Slider */}
      <div className="mt-4">
        <input
          type="range"
          min={5}
          max={120}
          step={1}
          value={minutes}
          onChange={handleSlider}
          className="w-full"
        />
      </div>

      {/* Actions */}
      <div className="mt-6 flex items-center gap-3">
        <button
          onClick={handleStart}
          disabled={running}
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:from-purple-700 hover:to-pink-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-pink-300 disabled:opacity-60"
        >
          {renderIcon()}
          Start
        </button>
        <button
          onClick={handleReset}
          className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white/80 px-5 py-2.5 text-sm font-semibold text-gray-800 shadow-sm transition hover:bg-white"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-4 w-4"><path d="M3 12a9 9 0 109-9v3" strokeWidth="1.5"/><path d="M3 12h3" strokeWidth="1.5"/></svg>
          Reset
        </button>
      </div>

      {/* Icon picker */}
      <div className="mt-4 flex items-center gap-2">
        <span className="text-xs text-gray-600">Start icon:</span>
        <button
          onClick={() => setStartIcon("play")}
          className={`inline-flex h-8 w-8 items-center justify-center rounded-full border ${startIcon === "play" ? "bg-gradient-to-r from-purple-600 to-pink-500 text-white border-transparent" : "border-gray-300 bg-white/80"}`}
          aria-label="Use Play icon"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4"><path d="M8 5v14l11-7-11-7z"/></svg>
        </button>
        <button
          onClick={() => setStartIcon("bolt")}
          className={`inline-flex h-8 w-8 items-center justify-center rounded-full border ${startIcon === "bolt" ? "bg-gradient-to-r from-purple-600 to-pink-500 text-white border-transparent" : "border-gray-300 bg-white/80"}`}
          aria-label="Use Bolt icon"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4"><path d="M13 3L4 14h7l-1 7 9-11h-7l1-7z"/></svg>
        </button>
        <button
          onClick={() => setStartIcon("sparkle")}
          className={`inline-flex h-8 w-8 items-center justify-center rounded-full border ${startIcon === "sparkle" ? "bg-gradient-to-r from-purple-600 to-pink-500 text-white border-transparent" : "border-gray-300 bg-white/80"}`}
          aria-label="Use Sparkle icon"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4"><path d="M12 2l1.8 4.6L18 8l-4.2 1.4L12 14l-1.8-4.6L6 8l4.2-1.4L12 2z"/></svg>
        </button>
      </div>

      {/* Clock circle */}
      <div className="mt-8 flex items-center justify-center">
        <div className="grid h-56 w-56 place-items-center rounded-full border-[10px] border-gray-300 bg-black/5 text-gray-900">
          <div className="text-5xl font-bold">{formatClock(secondsLeft)}</div>
          <div className="mt-2 text-xs text-manifestie-text-light">Focus Time</div>
        </div>
      </div>
    </div>
  );
}
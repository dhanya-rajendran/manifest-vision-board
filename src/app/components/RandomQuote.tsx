"use client";
import { useEffect, useState } from "react";

type Quote = {
  text: string;
  author: string;
};

async function fetchZenQuote(): Promise<Quote> {
  const res = await fetch("/api/quote", { cache: "no-store" });
  if (!res.ok) throw new Error("Quote proxy request failed");
  const data = await res.json();
  const text = data?.text ?? "Keep going. Your energy creates your reality.";
  const author = data?.author ?? "Unknown";
  return { text, author };
}

export default function RandomQuote() {
  const [quote, setQuote] = useState<Quote | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadQuote = async () => {
    setLoading(true);
    setError(null);
    try {
      const q = await fetchZenQuote();
      setQuote(q);
    } catch (e) {
      setError("Unable to load inspiration right now. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadQuote();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="mt-6 rounded-xl border border-white/60 bg-white/75 p-5 shadow-xl backdrop-blur-md ring-1 ring-white/40">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">Daily Inspiration</h2>
          <p className="text-xs text-manifestie-text-light">Random quote on each open</p>
        </div>
        <button
          onClick={loadQuote}
          className="inline-flex items-center gap-1.5 rounded-full bg-manifestie-purple-accent px-3 py-1.5 text-sm font-medium text-white shadow-sm transition hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-manifestie-purple-accent/40"
          aria-label="Refresh quote"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-4 w-4"><path d="M21 12a9 9 0 10-6.219 8.56" strokeWidth="1.5"/><path d="M21 12v7h-7" strokeWidth="1.5"/></svg>
          Refresh
        </button>
      </div>

      {loading && (
        <div className="mt-4 animate-pulse">
          <div className="h-4 w-3/4 rounded bg-gray-200"></div>
          <div className="mt-2 h-3 w-1/4 rounded bg-gray-200"></div>
        </div>
      )}

      {error && (
        <p className="mt-3 text-red-600">{error}</p>
      )}

      {!loading && !error && quote && (
        <blockquote className="mt-3">
          <p className="text-xl leading-relaxed text-manifestie-text-dark">“{quote.text}”</p>
          <footer className="mt-2 text-sm text-manifestie-text-light">— {quote.author}</footer>
        </blockquote>
      )}
    </div>
  );
}
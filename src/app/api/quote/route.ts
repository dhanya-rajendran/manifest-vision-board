import { NextResponse } from "next/server";

export async function GET() {
  try {
    const upstream = await fetch("https://zenquotes.io/api/random", {
      cache: "no-store",
    });
    if (!upstream.ok) {
      return NextResponse.json(
        { error: "Upstream ZenQuotes error" },
        { status: 502 }
      );
    }

    const data = await upstream.json();
    const item = Array.isArray(data) ? data[0] : null;
    const text = item?.q ?? "Keep going. Your energy creates your reality.";
    const author = item?.a ?? "Unknown";

    return NextResponse.json({ text, author });
  } catch (e) {
    return NextResponse.json(
      { error: "Failed to fetch quote" },
      { status: 500 }
    );
  }
}
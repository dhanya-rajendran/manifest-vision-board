import type { Metadata } from "next";
import Link from "next/link";
import { Open_Sans } from "next/font/google";
import "./globals.css";
import TaskManager from "./components/TaskManager";

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Manifest Wishes Pro",
  description: "Chrome extension UI built with Next.js and TailwindCSS",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${openSans.variable} antialiased font-sans min-h-screen bg-[url('/background.svg')] bg-fixed bg-cover bg-no-repeat text-manifestie-text-dark`}
      >
        <header className="sticky top-0 z-10 border-b border-gray-200 bg-white">
          <nav className="flex w-full items-center justify-between px-4 py-3">
            <Link href="/" className="font-semibold text-gray-800">
              Manifest Wishes Pro
            </Link>
            <ul className="flex gap-3 text-sm">
              <li>
                <Link className="rounded px-2 py-1 hover:bg-gray-100" href="/task">Task</Link>
              </li>
              <li>
                <Link className="rounded px-2 py-1 hover:bg-gray-100" href="/gratitude">Gratitude Journal</Link>
              </li>
              <li>
                <Link className="rounded px-2 py-1 hover:bg-gray-100" href="/vision">Vision Board</Link>
              </li>
              <li>
                <Link className="rounded px-2 py-1 hover:bg-gray-100" href="/369">369 Method</Link>
              </li>
              <li>
                <Link className="rounded px-2 py-1 hover:bg-gray-100" href="/timer">Timer</Link>
              </li>
            </ul>
          </nav>
        </header>
        <div className="w-full px-4 py-6">
          <div className="grid grid-cols-12 gap-4">
            {/* Left Sidebar: Tasks */}
            <aside className="col-span-12 md:col-span-3 lg:col-span-3">
              <div className="rounded-lg border border-gray-200 bg-manifestie-white p-3 shadow-manifestie-card-shadow">
                <h2 className="mb-3 text-sm font-semibold text-gray-700">Tasks</h2>
                <TaskManager />
              </div>
            </aside>

            {/* Main Content */}
            <main className="col-span-12 md:col-span-6 lg:col-span-6">
              <div className="rounded-lg border border-gray-200 bg-manifestie-white p-4 shadow-manifestie-card-shadow">
                {children}
              </div>
            </main>

            {/* Right Sidebar */}
            <aside className="col-span-12 md:col-span-3 lg:col-span-3">
              <div className="rounded-lg border border-gray-200 bg-manifestie-white p-3 shadow-manifestie-card-shadow">
                <h2 className="mb-2 text-sm font-semibold text-gray-700">Notes</h2>
                <p className="text-sm text-gray-600">This right sidebar is a placeholder. Add timers, quotes, or helpful tips here.</p>
              </div>
            </aside>
          </div>
        </div>
      </body>
    </html>
  );
}

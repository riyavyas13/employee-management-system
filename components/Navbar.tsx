"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <aside className="w-64 bg-slate-900 text-white min-h-screen p-6">
      <h1 className="text-2xl font-bold mb-10">
        <div className="mb-10">
  <h1 className="text-3xl font-bold">
    EMS
  </h1>

  <p className="text-slate-400 text-sm mt-1">
    Admin Dashboard
  </p>
</div>
      </h1>

      <nav className="flex flex-col gap-4">
        <Link href="/" className="p-3 rounded-lg hover:bg-slate-800 transition">🏠 Home</Link>
        <Link href="/dashboard" className="p-3 rounded-lg hover:bg-slate-800 transition">📊 Dashboard</Link>
        <Link href="/employees" className="p-3 rounded-lg hover:bg-slate-800 transition">👥 Employees</Link>
        <Link href="/projects" className="p-3 rounded-lg hover:bg-slate-800 transition">📁 Projects</Link>
        <Link href="/tasks" className="p-3 rounded-lg hover:bg-slate-800 transition">✅ Tasks</Link>

        <button
          onClick={() => setDarkMode(!darkMode)}
          className="mt-8 bg-slate-700 hover:bg-slate-600 rounded-lg p-2"
        >
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
      </nav>
    </aside>
  );
}
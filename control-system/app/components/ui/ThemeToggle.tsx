// components/ui/ThemeToggle.tsx
"use client";

import { useThemeStore } from "../../store/useThemeStore";

export default function ThemeToggle() {
  const { theme, setTheme } = useThemeStore();

  return (
    <button
      className="btn btn-sm"
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
    >
      {theme === "light" ? "🌙 Dark" : "☀️ Light"}
    </button>
  );
}
"use client";

import { Moon, Sun } from "lucide-react";

import { THEME_KEY } from "@/lib/theme";

function toggleTheme() {
  const isDark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
  } catch {
    // Storage can be blocked. The theme still changes for this visit.
  }
}

/** Switches between light and dark mode and remembers the choice. */
export function ThemeToggle() {
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Switch between light and dark mode"
      className="-mr-2.5 grid size-11 cursor-pointer place-items-center"
    >
      <Moon aria-hidden className="size-6 dark:hidden" />
      <Sun aria-hidden className="hidden size-6 dark:block" />
    </button>
  );
}

"use client";
import React, { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

/**
 * Single light/dark toggle. There is no System option in the UI — the site
 * follows the system theme by default, and the icon always shows the theme
 * that is actually active (moon for dark, sun for light). Clicking switches
 * to the other theme.
 */
const ThemeToggle = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Switch to light theme" : "Switch to dark theme"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="grid h-10 w-10 cursor-pointer place-items-center rounded-full text-zinc-600 transition hover:bg-zinc-100 hover:text-secondarymain dark:text-zinc-300 dark:hover:bg-zinc-800"
    >
      {isDark ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
    </button>
  );
};

export default ThemeToggle;

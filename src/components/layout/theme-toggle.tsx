"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const isLight = document.documentElement.classList.contains("light");
    setTheme(isLight ? "light" : "dark");
    setMounted(true);
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.classList.toggle("light", next === "light");
    try {
      localStorage.setItem("tf-theme", next);
    } catch {
      /* privacy mode */
    }
  };

  return (
    <button
      type="button"
      aria-label={
        mounted
          ? `Switch to ${theme === "dark" ? "light" : "dark"} mode`
          : "Switch theme"
      }
      onClick={toggle}
      className="flex h-8 w-8 items-center justify-center rounded-full text-ink-muted transition-colors duration-[180ms] ease-editorial hover:text-ink"
    >
      {theme === "dark" ? <MoonIcon /> : <SunIcon />}
    </button>
  );
}

function MoonIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <path
        d="M11 7.5c0 2.49-2.01 4.5-4.5 4.5-1.5 0-2.84-.74-3.66-1.87A4.5 4.5 0 0 0 9.13 3a5 5 0 0 1 1.87 4.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <circle cx="7" cy="7" r="2.75" fill="currentColor" />
      <g stroke="currentColor" strokeWidth="1.25" strokeLinecap="round">
        <line x1="7" y1="1" x2="7" y2="2.2" />
        <line x1="7" y1="11.8" x2="7" y2="13" />
        <line x1="1" y1="7" x2="2.2" y2="7" />
        <line x1="11.8" y1="7" x2="13" y2="7" />
        <line x1="2.7" y1="2.7" x2="3.55" y2="3.55" />
        <line x1="10.45" y1="10.45" x2="11.3" y2="11.3" />
        <line x1="2.7" y1="11.3" x2="3.55" y2="10.45" />
        <line x1="10.45" y1="3.55" x2="11.3" y2="2.7" />
      </g>
    </svg>
  );
}

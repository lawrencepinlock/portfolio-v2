"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "portfolio-theme";
const THEME_EVENT = "portfolio-theme-change";

function subscribe(callback) {
  if (typeof window === "undefined") {
    return () => {};
  }

  const onStorage = (event) => {
    if (event.key === STORAGE_KEY) {
      callback();
    }
  };

  window.addEventListener("storage", onStorage);
  window.addEventListener(THEME_EVENT, callback);

  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(THEME_EVENT, callback);
  };
}

function getSnapshot() {
  if (typeof document === "undefined") {
    return "dark";
  }
  return document.documentElement.classList.contains("light") ? "light" : "dark";
}

function getServerSnapshot() {
  return "dark";
}

function applyTheme(nextTheme) {
  const root = document.documentElement;
  if (nextTheme === "light") {
    root.classList.remove("dark");
    root.classList.add("light");
    root.style.colorScheme = "light";
  } else {
    root.classList.remove("light");
    root.classList.add("dark");
    root.style.colorScheme = "dark";
  }

  try {
    localStorage.setItem(STORAGE_KEY, nextTheme);
  } catch {
    // Ignore storage errors in restricted browsing contexts.
  }

  window.dispatchEvent(new Event(THEME_EVENT));
}

/**
 * Accessible dark/light theme toggle persisted in localStorage.
 * Defaults to dark mode for first-time visitors and avoids hydration mismatch
 * via useSyncExternalStore.
 */
export function ThemeToggle({ className }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const isLight = theme === "light";

  const handleToggle = () => {
    applyTheme(isLight ? "dark" : "light");
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
      title={isLight ? "Switch to dark mode" : "Switch to light mode"}
      className={cn(
        "inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-line bg-surface text-fg-secondary transition-colors hover:border-accent-border hover:text-fg",
        className
      )}
    >
      {isLight ? (
        <Moon className="h-4 w-4 text-accent-cyan" aria-hidden="true" />
      ) : (
        <Sun className="h-4 w-4 text-accent-cyan" aria-hidden="true" />
      )}
    </button>
  );
}

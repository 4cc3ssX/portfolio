"use client";

import { useLayoutEffect } from "react";
import { applyTheme } from "@/lib/theme";

const SUN =
  "M11 7A4 4 0 1 0 11 15A4 4 0 1 0 11 7M11 1.5V3M11 19V20.5M1.5 11H3M19 11H20.5M4.3 4.3L5.3 5.3M16.7 16.7L17.7 17.7M4.3 17.7L5.3 16.7M16.7 5.3L17.7 4.3";
const MOON = "M18.5 13.2A8 8 0 1 1 8.8 3.5A6.3 6.3 0 0 0 18.5 13.2Z";

function toggle() {
  const root = document.documentElement;
  const theme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = theme;
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // Still applies to this visit.
  }
}

/** Both icons are in the page and CSS shows one, so there is no state to hydrate. */
export function ThemeToggle() {
  useLayoutEffect(() => {
    // Next builds the page for a missing article in the browser, where the
    // layout's <head> script doesn't run.
    if (!document.documentElement.dataset.theme) applyTheme();
    const device = matchMedia("(prefers-color-scheme: dark)");
    device.addEventListener("change", applyTheme);
    return () => device.removeEventListener("change", applyTheme);
  }, []);

  return (
    <button type="button" className="ib" onClick={toggle}>
      {[
        ["Switch to dark mode", MOON, "dark:hidden"],
        ["Switch to light mode", SUN, "hidden dark:block"],
      ].map(([label, d, className]) => (
        <svg
          key={label}
          role="img"
          aria-label={label}
          className={className}
          width="22"
          height="22"
          viewBox="0 0 22 22"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d={d} />
        </svg>
      ))}
    </button>
  );
}

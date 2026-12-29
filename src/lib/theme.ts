/**
 * Sets the visitor's saved theme, or the system's. The layout also inlines this
 * function's source in <head>, so it can't use anything from outside itself.
 */
export function applyTheme() {
  let theme: string | null = null;
  try {
    theme = localStorage.getItem("theme");
  } catch {
    // Storage is blocked, so follow the system.
  }
  document.documentElement.dataset.theme =
    theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
}

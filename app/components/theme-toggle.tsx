"use client";

const STORAGE_KEY = "arena-observatory-theme";

export function ThemeToggle() {
  function toggleTheme() {
    const currentTheme = document.documentElement.dataset.theme;
    const nextTheme = currentTheme === "dark" ? "light" : "dark";

    document.documentElement.dataset.theme = nextTheme;

    try {
      window.localStorage.setItem(STORAGE_KEY, nextTheme);
    } catch {
      // The theme still changes for this session when storage is unavailable.
    }
  }

  return (
    <button
      aria-label="Toggle colour theme"
      className="theme-toggle"
      onClick={toggleTheme}
      title="Toggle colour theme"
      type="button"
    >
      <span aria-hidden="true" className="theme-toggle-icon">◐</span>
      <span className="theme-label theme-label-light">Light</span>
      <span className="theme-label theme-label-dark">Dark</span>
    </button>
  );
}

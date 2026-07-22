import type { Theme } from "../domain/Theme";

const themeStorageKey = "yousef-portfolio-theme";

export function readThemePreference(): Theme {
  const savedTheme = window.localStorage.getItem(themeStorageKey);
  if (savedTheme === "light" || savedTheme === "dark") return savedTheme;

  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

export function saveThemePreference(theme: Theme) {
  window.localStorage.setItem(themeStorageKey, theme);
}

export function applyThemePreference(theme: Theme) {
  document.documentElement.dataset.theme = theme;
}

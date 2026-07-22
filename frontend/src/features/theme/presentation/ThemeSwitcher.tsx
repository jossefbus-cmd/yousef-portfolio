"use client";

import { useLocalization } from "../../../core/localization/LocalizationProvider";
import { availableThemes } from "../domain/Theme";
import { useTheme } from "./ThemeProvider";

const themeIcons = {
  light: "☀",
  dark: "☾",
} as const;

export function ThemeSwitcher() {
  const { t } = useLocalization("home");
  const { theme, setTheme } = useTheme();

  return (
    <div className="theme-switcher" aria-label={t("theme_switch_label")} role="group">
      {availableThemes.map((option) => (
        <button
          aria-label={t(`theme_${option}`)}
          aria-pressed={theme === option}
          className={theme === option ? "is-active" : ""}
          key={option}
          onClick={() => setTheme(option)}
          title={t(`theme_${option}`)}
          type="button"
        >
          <span aria-hidden="true">{themeIcons[option]}</span>
        </button>
      ))}
    </div>
  );
}

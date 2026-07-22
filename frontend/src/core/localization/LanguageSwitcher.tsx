"use client";

import { useLocalization } from "./LocalizationProvider";

export function LanguageSwitcher({ label }: { label: string }) {
  const { locale, availableLocales, setLocale } = useLocalization("home");

  return (
    <div className="language-switcher" aria-label={label} role="group">
      {availableLocales.map((language) => (
        <button
          className={locale === language ? "is-active" : ""}
          key={language}
          onClick={() => setLocale(language)}
          type="button"
          aria-pressed={locale === language}
        >
          {language.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

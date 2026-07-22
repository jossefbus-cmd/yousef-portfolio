"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  createLanguageRegistry,
  type LanguageCatalog,
  type LanguagePage,
  type TextFormatting,
} from "./languageRegistry";

type LocalizationContextValue = {
  locale: string;
  availableLocales: string[];
  setLocale: (locale: string) => void;
  translate: (page: LanguagePage, key: string) => string;
};

const LocalizationContext = createContext<LocalizationContextValue | null>(null);
const localeStorageKey = "yousef-portfolio-locale";

function applyFormatting(locale: string, formatting: TextFormatting) {
  const root = document.documentElement;

  root.lang = locale;
  root.dir = formatting.direction;
  root.style.setProperty("--font-body", formatting.body_font_family);
  root.style.setProperty("--font-heading", formatting.heading_font_family);
  root.style.setProperty("--dark-text-color", formatting.text_color);
  root.style.setProperty("--dark-muted-text-color", formatting.muted_text_color);
  root.style.setProperty("--light-text-color", formatting.light_text_color);
  root.style.setProperty("--light-muted-text-color", formatting.light_muted_text_color);
  root.style.setProperty("--base-font-size", formatting.base_font_size);
  root.style.setProperty("--body-letter-spacing", formatting.body_letter_spacing);
  root.style.setProperty("--heading-letter-spacing", formatting.heading_letter_spacing);
  root.style.setProperty("--body-line-height", formatting.body_line_height);
  root.style.setProperty("--heading-line-height", formatting.heading_line_height);
}

export function LocalizationProvider({
  catalog,
  children,
}: {
  catalog: LanguageCatalog;
  children: React.ReactNode;
}) {
  const languageRegistry = useMemo(() => createLanguageRegistry(catalog), [catalog]);
  const [locale, setLocaleState] = useState(languageRegistry.fallbackLocale);

  useEffect(() => {
    const savedLocale = window.localStorage.getItem(localeStorageKey);
    if (savedLocale && languageRegistry.availableLocales.includes(savedLocale)) {
      setLocaleState(savedLocale);
    }
  }, [languageRegistry.availableLocales]);

  useEffect(() => {
    applyFormatting(locale, languageRegistry.getFormatting(locale));
    window.localStorage.setItem(localeStorageKey, locale);
  }, [languageRegistry, locale]);

  const setLocale = useCallback((nextLocale: string) => {
    if (languageRegistry.availableLocales.includes(nextLocale)) {
      setLocaleState(nextLocale);
    }
  }, [languageRegistry.availableLocales]);

  const translate = useCallback(
    (page: LanguagePage, key: string) => {
      const active = languageRegistry.getPage(locale, page)[key];
      const fallback = languageRegistry.getPage(languageRegistry.fallbackLocale, page)[key];
      return active ?? fallback ?? key;
    },
    [locale],
  );

  const value = useMemo(
    () => ({ locale, availableLocales: languageRegistry.availableLocales, setLocale, translate }),
    [locale, setLocale, translate],
  );

  return <LocalizationContext.Provider value={value}>{children}</LocalizationContext.Provider>;
}

export function useLocalization(page: LanguagePage) {
  const context = useContext(LocalizationContext);
  if (!context) throw new Error("useLocalization must be used inside LocalizationProvider");

  return {
    locale: context.locale,
    availableLocales: context.availableLocales,
    setLocale: context.setLocale,
    t: (key: string) => context.translate(page, key),
  };
}

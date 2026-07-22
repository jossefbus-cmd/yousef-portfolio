/// <reference types="vite/client" />

export type LanguagePage = "home" | "projects" | "project-detail";
export type TextDictionary = Record<string, string>;

export type TextFormatting = {
  direction: "rtl" | "ltr";
  body_font_family: string;
  heading_font_family: string;
  text_color: string;
  muted_text_color: string;
  light_text_color: string;
  light_muted_text_color: string;
  base_font_size: string;
  body_letter_spacing: string;
  heading_letter_spacing: string;
  body_line_height: string;
  heading_line_height: string;
};

type LanguageBundle = {
  pages: Partial<Record<LanguagePage, TextDictionary>>;
  formatting?: TextFormatting;
};

const languageFiles = import.meta.glob("/languages/*/*.json", {
  eager: true,
  import: "default",
}) as Record<string, TextDictionary>;

const bundles: Record<string, LanguageBundle> = {};

Object.entries(languageFiles).forEach(([path, content]) => {
  const parts = path.split("/");
  const locale = parts.at(-2);
  const fileName = parts.at(-1)?.replace(".json", "");

  if (!locale || !fileName) return;

  bundles[locale] ??= { pages: {} };

  if (fileName === "formatting") {
    bundles[locale].formatting = content as TextFormatting;
    return;
  }

  bundles[locale].pages[fileName as LanguagePage] = content;
});

const fallbackLocale = bundles.en ? "en" : bundles.ar ? "ar" : Object.keys(bundles)[0] ?? "en";

export const languageRegistry = {
  fallbackLocale,
  availableLocales: Object.keys(bundles).sort((a, b) => {
    if (a === fallbackLocale) return -1;
    if (b === fallbackLocale) return 1;
    return a.localeCompare(b);
  }),
  getFormatting(locale: string): TextFormatting {
    return (
      bundles[locale]?.formatting ??
      bundles[fallbackLocale]?.formatting ?? {
        direction: "rtl",
        body_font_family: "Tahoma, Arial, sans-serif",
        heading_font_family: "Tahoma, Arial, sans-serif",
        text_color: "#f8f8fc",
        muted_text_color: "#aeb8cf",
        light_text_color: "#172033",
        light_muted_text_color: "#5d6980",
        base_font_size: "16px",
        body_letter_spacing: "0",
        heading_letter_spacing: "-0.045em",
        body_line_height: "1.85",
        heading_line_height: "1.08",
      }
    );
  },
  getPage(locale: string, page: LanguagePage): TextDictionary {
    return bundles[locale]?.pages[page] ?? bundles[fallbackLocale]?.pages[page] ?? {};
  },
};

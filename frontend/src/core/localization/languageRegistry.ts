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

export type LanguageBundle = {
  pages: Partial<Record<LanguagePage, TextDictionary>>;
  formatting?: TextFormatting;
};

export type LanguageCatalog = Record<string, LanguageBundle>;

const defaultFormatting: TextFormatting = {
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
};

export function createLanguageRegistry(catalog: LanguageCatalog) {
  const fallbackLocale = catalog.en
    ? "en"
    : catalog.ar
      ? "ar"
      : Object.keys(catalog)[0] ?? "en";

  return {
    fallbackLocale,
    availableLocales: Object.keys(catalog).sort((a, b) => {
      if (a === fallbackLocale) return -1;
      if (b === fallbackLocale) return 1;
      return a.localeCompare(b);
    }),
    getFormatting(locale: string): TextFormatting {
      return (
        catalog[locale]?.formatting ??
        catalog[fallbackLocale]?.formatting ??
        defaultFormatting
      );
    },
    getPage(locale: string, page: LanguagePage): TextDictionary {
      return catalog[locale]?.pages[page] ?? catalog[fallbackLocale]?.pages[page] ?? {};
    },
  };
}

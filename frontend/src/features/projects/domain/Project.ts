export type ProjectSlug = "shifath" | "shifath-hotels" | "shifath-store" | "dafqo" | "almuthanna" | "trusted-restaurant";

export type Project = {
  slug: ProjectSlug;
  year: string;
  accent: string;
  accentAlt: string;
  visual: "health" | "hotel" | "store" | "ledger" | "trade" | "restaurant";
  url?: string;
};

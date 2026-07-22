export type ProjectSlug = "nabd" | "atlas" | "flowdesk" | "sakan";

export type Project = {
  slug: ProjectSlug;
  year: string;
  accent: string;
  accentAlt: string;
  visual: "mobile" | "map" | "dashboard" | "property";
};

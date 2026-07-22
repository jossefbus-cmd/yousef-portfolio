export type DetailProject = {
  slug: "nabd" | "atlas" | "flowdesk" | "sakan";
  year: string;
  accent: string;
  accentAlt: string;
  visual: "mobile" | "map" | "dashboard" | "property";
};

export type ProjectDetail = {
  project: DetailProject;
  nextProject: DetailProject;
};

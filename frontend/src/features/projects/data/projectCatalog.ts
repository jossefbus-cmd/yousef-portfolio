import type { Project } from "../domain/Project";

const projectCatalog: Project[] = [
  {
    slug: "nabd",
    year: "2026",
    accent: "#4f91cc",
    accentAlt: "#b7d9f2",
    visual: "mobile",
  },
  {
    slug: "atlas",
    year: "2026",
    accent: "#2f76b4",
    accentAlt: "#8dc7f0",
    visual: "map",
  },
  {
    slug: "flowdesk",
    year: "2025",
    accent: "#6ca7d6",
    accentAlt: "#d3eafa",
    visual: "dashboard",
  },
  {
    slug: "sakan",
    year: "2025",
    accent: "#245d8c",
    accentAlt: "#9fc9e8",
    visual: "property",
  },
];

export function listProjects() {
  return projectCatalog;
}

export function findProject(slug: string) {
  return projectCatalog.find((project) => project.slug === slug);
}

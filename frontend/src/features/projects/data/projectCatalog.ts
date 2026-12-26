import type { Project } from "../domain/Project";

const projectCatalog: Project[] = [
  {
    slug: "shifath",
    year: "2026",
    visual: "health",
    accent: "#1ca9a0",
    accentAlt: "#76e0d0",
    url: "https://shifath.com"
  },
  {
    slug: "shifath-hotels",
    year: "2026",
    visual: "hotel",
    accent: "#b0a1f0",
    accentAlt: "#dfd8ff"
  },
  {
    slug: "shifath-store",
    year: "2026",
    visual: "store",
    accent: "#e0a46e",
    accentAlt: "#f5d2ac",
    url: "https://store.shifath.com"
  },
  {
    slug: "dafqo",
    year: "2026",
    visual: "ledger",
    accent: "#62b7f3",
    accentAlt: "#b1dbfb"
  },
  {
    slug: "almuthanna",
    year: "2026",
    visual: "trade",
    accent: "#50b995",
    accentAlt: "#b2e4cd",
    url: "https://almuthanna-trade.web.app"
  },
  {
    slug: "trusted-restaurant",
    year: "2026",
    visual: "restaurant",
    accent: "#e48d85",
    accentAlt: "#f7c3b8"
  }
];

export function listProjects() { return projectCatalog; }
export function findProject(slug: string) { return projectCatalog.find((project) => project.slug === slug); }

import "server-only";

// Bundle the dictionaries so both Next.js and Cloudflare Worker builds render
// from the same source without relying on filesystem reads in production.
import enHome from "../../../../languages/en/home.json";
import enProjects from "../../../../languages/en/projects.json";
import enDetails from "../../../../languages/en/project-detail.json";
import enFormatting from "../../../../languages/en/formatting.json";
import arHome from "../../../../languages/ar/home.json";
import arProjects from "../../../../languages/ar/projects.json";
import arDetails from "../../../../languages/ar/project-detail.json";
import arFormatting from "../../../../languages/ar/formatting.json";
import type { LanguageCatalog, TextFormatting } from "./languageRegistry";

export async function loadLanguageCatalog(): Promise<LanguageCatalog> {
  return {
    en: { pages: { home: enHome, projects: enProjects, "project-detail": enDetails }, formatting: enFormatting as TextFormatting },
    ar: { pages: { home: arHome, projects: arProjects, "project-detail": arDetails }, formatting: arFormatting as TextFormatting },
  };
}

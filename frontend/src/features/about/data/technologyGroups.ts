import type { TechnologyGroup } from "../domain/TechnologyGroup";

export const technologyGroups: TechnologyGroup[] = [
  {
    titleKey: "tech_mobile_title",
    descriptionKey: "tech_mobile_description",
    items: ["Flutter", "Swift"],
  },
  {
    titleKey: "tech_web_title",
    descriptionKey: "tech_web_description",
    items: ["React", "TypeScript"],
  },
  {
    titleKey: "tech_backend_title",
    descriptionKey: "tech_backend_description",
    items: ["Node.js", "JSON", "C"],
  },
];

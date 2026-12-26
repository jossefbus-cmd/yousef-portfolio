import { AboutSection } from "../frontend/src/features/about/integration";
import { ContactSection } from "../frontend/src/features/contact/integration";
import { HeroSection } from "../frontend/src/features/hero/integration";
import { ProjectsShowcase } from "../frontend/src/features/projects/integration";

export default function Home() {
  return <main className="portfolio-page" id="top"><HeroSection /><ProjectsShowcase /><AboutSection /><ContactSection /></main>;
}

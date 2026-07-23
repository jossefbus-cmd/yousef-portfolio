import { AboutSection } from "../frontend/src/features/about/integration";
import { HeroSection } from "../frontend/src/features/hero/integration";
import { ProjectsShowcase } from "../frontend/src/features/projects/integration";

export default function Home() {
  return (
    <main className="portfolio-page">
      <section className="portfolio-home" id="top">
        <HeroSection />
        <ProjectsShowcase />
      </section>
      <AboutSection />
    </main>
  );
}

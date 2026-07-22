import { AboutSection } from "../frontend/src/features/about/integration";
import { ContactSection } from "../frontend/src/features/contact/integration";
import { HeroSection } from "../frontend/src/features/hero/integration";
import { ProjectsHelix } from "../frontend/src/features/projects/integration";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <ProjectsHelix />
      <ContactSection />
    </main>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useLocalization } from "../../../core/localization/LocalizationProvider";
import { SectionHeading } from "../../../core/ui/SectionHeading";
import { listProjects } from "../data/projectCatalog";
import { ProjectArtwork } from "./ProjectArtwork";

export function ProjectsHelix() {
  const { t } = useLocalization("projects");
  const projects = listProjects();
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const innerRefs = useRef<Array<HTMLDivElement | null>>([]);
  const progressRef = useRef<HTMLSpanElement>(null);
  const activeRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const section = sectionRef.current;
      if (!section) return;

      const bounds = section.getBoundingClientRect();
      const travel = Math.max(1, section.offsetHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -bounds.top / travel));
      const radius = Math.min(430, Math.max(150, window.innerWidth * 0.27));
      const verticalTravel = Math.min(850, window.innerHeight * 1.04);
      let closestIndex = 0;
      let closestDepth = Number.NEGATIVE_INFINITY;

      cardRefs.current.forEach((card, index) => {
        const inner = innerRefs.current[index];
        if (!card || !inner) return;

        const phase = progress * Math.PI * 3.8 + index * ((Math.PI * 2) / projects.length);
        const x = Math.sin(phase) * radius;
        const z = Math.cos(phase) * radius;
        const y = (0.5 - progress) * verticalTravel * 1.55 + (index - 1.5) * 150;
        const depth = (z + radius) / (radius * 2);
        const scale = 0.68 + depth * 0.36;
        const flip = progress * 760 + index * 92;

        card.style.transform = `translate3d(-50%, -50%, ${z}px) translate3d(${x}px, ${y}px, 0) scale(${scale})`;
        card.style.opacity = `${0.24 + depth * 0.76}`;
        card.style.zIndex = `${Math.round(depth * 100)}`;
        card.style.filter = `saturate(${0.58 + depth * 0.62}) blur(${(1 - depth) * 1.1}px)`;
        inner.style.transform = `rotateY(${flip}deg)`;

        if (z > closestDepth) {
          closestDepth = z;
          closestIndex = index;
        }
      });

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }

      if (activeRef.current !== closestIndex) {
        activeRef.current = closestIndex;
        setActiveIndex(closestIndex);
      }
    };

    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [projects.length]);

  return (
    <section className="helix-section" id="work" ref={sectionRef}>
      <div className="helix-sticky">
        <div className="helix-copy">
          <SectionHeading
            kicker={t("section_kicker")}
            title={t("section_title")}
            description={t("section_description")}
          />
        </div>

        <div className="helix-status" aria-live="polite">
          <span>{t("progress_label")}</span>
          <strong>{String(activeIndex + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</strong>
          <div><span ref={progressRef} /></div>
        </div>

        <div className="helix-stage">
          <div className="helix-axis" aria-hidden="true"><i /><i /><i /></div>
          {projects.map((project, index) => {
            const title = t(`${project.slug}_title`);
            const style = {
              "--project-accent": project.accent,
              "--project-accent-alt": project.accentAlt,
            } as CSSProperties;

            return (
              <Link
                aria-label={`${title} — ${t("card_back_cta")}`}
                className="project-card"
                href={`/projects/${project.slug}`}
                key={project.slug}
                ref={(node) => { cardRefs.current[index] = node; }}
                style={style}
              >
                <div className="project-card__inner" ref={(node) => { innerRefs.current[index] = node; }}>
                  <article className="project-card__face project-card__front">
                    <div className="project-card__meta">
                      <span>{t(`${project.slug}_category`)}</span>
                      <i>{project.year}</i>
                    </div>
                    <ProjectArtwork project={project} />
                    <div className="project-card__copy">
                      <h3>{title}</h3>
                      <p>{t(`${project.slug}_summary`)}</p>
                      <span>{t(`${project.slug}_stack`)}</span>
                    </div>
                  </article>
                  <article className="project-card__face project-card__back">
                    <span>{t("card_back_label")}</span>
                    <strong>{title}</strong>
                    <p>{t(`${project.slug}_summary`)}</p>
                    <i>{t("card_back_cta")} ↗</i>
                  </article>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="helix-hint">
          <i aria-hidden="true">↓</i>
          <span>{t("motion_hint")}</span>
        </div>
      </div>
    </section>
  );
}

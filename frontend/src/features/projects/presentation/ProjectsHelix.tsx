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
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const smoothStep = (value: number) => value * value * (3 - 2 * value);

    const getTimelinePosition = (progress: number) => {
      const rawChapter = Math.min(projects.length - 0.0001, progress * projects.length);
      const chapter = Math.floor(rawChapter);
      const chapterProgress = rawChapter - chapter;

      if (chapter >= projects.length - 1) return projects.length - 1;
      if (chapterProgress <= 0.22) return chapter;
      if (chapterProgress >= 0.78) return chapter + 1;

      const transition = (chapterProgress - 0.22) / 0.56;
      return chapter + smoothStep(transition);
    };

    const update = () => {
      frame = 0;
      const section = sectionRef.current;
      if (!section) return;

      const bounds = section.getBoundingClientRect();
      const travel = Math.max(1, section.offsetHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -bounds.top / travel));
      const timelinePosition = getTimelinePosition(progress);
      const closestIndex = Math.round(timelinePosition);
      const radius = Math.min(360, Math.max(130, window.innerWidth * 0.23));
      const verticalSpacing = Math.min(330, Math.max(210, window.innerHeight * 0.3));

      cardRefs.current.forEach((card, index) => {
        const inner = innerRefs.current[index];
        if (!card || !inner) return;

        const delta = index - timelinePosition;
        const limitedDelta = Math.max(-1.65, Math.min(1.65, delta));
        const angle = limitedDelta * Math.PI * 0.68;
        const distance = Math.abs(delta);
        const x = prefersReducedMotion ? 0 : Math.sin(angle) * radius;
        const y = limitedDelta * verticalSpacing;
        const z = prefersReducedMotion ? -distance * 80 : (Math.cos(angle) - 1) * 290;
        const scale = Math.max(0.7, 1 - distance * 0.17);
        const opacity = Math.max(0, 1 - Math.max(0, distance - 0.15) * 0.62);
        const flip = prefersReducedMotion ? 0 : limitedDelta * 150;
        const isInteractive = distance < 0.48;

        card.style.transform = `translate3d(-50%, -50%, ${z}px) translate3d(${x}px, ${y}px, 0) scale(${scale})`;
        card.style.opacity = `${opacity}`;
        card.style.zIndex = `${100 - Math.round(distance * 20)}`;
        card.style.pointerEvents = isInteractive ? "auto" : "none";
        card.tabIndex = isInteractive ? 0 : -1;
        inner.style.transform = `rotateY(${flip}deg)`;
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

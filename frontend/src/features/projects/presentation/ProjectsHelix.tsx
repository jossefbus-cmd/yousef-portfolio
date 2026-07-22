"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useLocalization } from "../../../core/localization/LocalizationProvider";
import { SectionHeading } from "../../../core/ui/SectionHeading";
import { ArrowIcon } from "../../../core/ui/ArrowIcon";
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
    let targetPosition = 0;
    let currentPosition = 0;
    let sectionTop = 0;
    let scrollTravel = 1;
    let previousTime = performance.now();
    let initialized = false;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const visibleRange = 1.72;

    const measure = () => {
      const section = sectionRef.current;
      if (!section) return;

      const bounds = section.getBoundingClientRect();
      const stickyHeight = section.firstElementChild instanceof HTMLElement
        ? section.firstElementChild.offsetHeight
        : window.innerHeight;
      sectionTop = window.scrollY + bounds.top;
      scrollTravel = Math.max(1, section.offsetHeight - stickyHeight);
    };

    const readTarget = () => {
      const progress = Math.min(
        1,
        Math.max(0, (window.scrollY - sectionTop) / scrollTravel),
      );
      targetPosition = progress * Math.max(0, projects.length - 1);

      if (!initialized) {
        currentPosition = targetPosition;
        initialized = true;
      }
    };

    const renderCards = (timelinePosition: number) => {
      const closestIndex = Math.round(timelinePosition);
      const isCompact = window.innerWidth <= 800;
      const radius = isCompact
        ? Math.min(150, Math.max(108, window.innerWidth * 0.34))
        : Math.min(330, Math.max(190, window.innerWidth * 0.21));
      const verticalSpacing = isCompact ? 188 : Math.min(260, Math.max(205, window.innerHeight * 0.24));

      cardRefs.current.forEach((card, index) => {
        const inner = innerRefs.current[index];
        if (!card || !inner) return;

        const delta = index - timelinePosition;
        const limitedDelta = Math.max(-1.9, Math.min(1.9, delta));
        const distance = Math.abs(delta);
        const curve = Math.tanh(limitedDelta * 1.08);
        const x = prefersReducedMotion ? 0 : curve * radius;
        const y = limitedDelta * verticalSpacing;
        const z = prefersReducedMotion ? 0 : -Math.min(distance, visibleRange) * 175;
        const scale = Math.max(0.76, 1 - distance * 0.105);
        const opacity = Math.max(0, 1 - Math.max(0, distance - 0.12) * 0.48);
        const tilt = prefersReducedMotion ? 0 : curve * -12;
        const roll = prefersReducedMotion ? 0 : curve * 2.4;
        const isVisible = distance <= visibleRange;

        card.style.transform = `translate3d(-50%, -50%, ${z}px) translate3d(${x}px, ${y}px, 0) scale(${scale})`;
        card.style.opacity = `${opacity}`;
        inner.style.transform = `rotateY(${tilt}deg) rotateZ(${roll}deg)`;

        const visibility = isVisible ? "true" : "false";
        if (card.dataset.visible !== visibility) {
          card.dataset.visible = visibility;
          card.tabIndex = isVisible ? 0 : -1;
        }

        const layer = `${100 - Math.round(distance * 10)}`;
        if (card.style.zIndex !== layer) card.style.zIndex = layer;
      });

      if (progressRef.current) {
        const progress = projects.length <= 1 ? 1 : timelinePosition / (projects.length - 1);
        progressRef.current.style.transform = `scaleX(${progress})`;
      }

      if (activeRef.current !== closestIndex) {
        activeRef.current = closestIndex;
        setActiveIndex(closestIndex);
      }
    };

    const animate = (time: number) => {
      const deltaTime = Math.min(48, Math.max(1, time - previousTime));
      previousTime = time;
      const smoothingTime = prefersReducedMotion ? 28 : 52;
      const damping = 1 - Math.exp(-deltaTime / smoothingTime);
      currentPosition += (targetPosition - currentPosition) * damping;

      if (Math.abs(targetPosition - currentPosition) < 0.0005) {
        currentPosition = targetPosition;
      }

      renderCards(currentPosition);

      if (currentPosition !== targetPosition) {
        frame = window.requestAnimationFrame(animate);
      } else {
        frame = 0;
      }
    };

    const requestUpdate = () => {
      readTarget();
      if (!frame) {
        previousTime = performance.now();
        frame = window.requestAnimationFrame(animate);
      }
    };

    const handleResize = () => {
      measure();
      requestUpdate();
    };

    measure();
    readTarget();
    renderCards(currentPosition);
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", handleResize);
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
                </div>
              </Link>
            );
          })}
        </div>

        <div className="helix-hint">
          <ArrowIcon className="helix-hint__icon" direction="down" />
          <span>{t("motion_hint")}</span>
        </div>
      </div>
    </section>
  );
}

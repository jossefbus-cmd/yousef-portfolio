"use client";

import { useEffect, useRef } from "react";
import { cinematicTimeline } from "../data/cinematicTimeline";
import { chapterProgress } from "../domain/CinematicChapter";

function ease(value: number) {
  return 1 - Math.pow(1 - value, 3);
}

function mix(from: number, to: number, progress: number) {
  return from + (to - from) * progress;
}

export function useCinematicHero<T extends HTMLElement>() {
  const sectionRef = useRef<T>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;

    const update = () => {
      frame = 0;
      const bounds = section.getBoundingClientRect();
      const travel = Math.max(1, section.offsetHeight - window.innerHeight);
      const progress = reducedMotion ? 0.2 : Math.min(1, Math.max(0, -bounds.top / travel));
      const isRtl = document.documentElement.dir === "rtl";
      const titleEnter = ease(chapterProgress(progress, cinematicTimeline.titleEnter));
      const titleExit = ease(chapterProgress(progress, cinematicTimeline.titleExit));
      const stackEnter = ease(chapterProgress(progress, cinematicTimeline.stackEnter));
      const stackTravel = ease(chapterProgress(progress, cinematicTimeline.stackTravel));
      const stackExit = ease(chapterProgress(progress, cinematicTimeline.stackExit));
      const statementEnter = ease(chapterProgress(progress, cinematicTimeline.statementEnter));
      const statementExit = ease(chapterProgress(progress, cinematicTimeline.statementExit));
      const transition = ease(chapterProgress(progress, cinematicTimeline.transition));
      const titleDirection = isRtl ? 1 : -1;
      const stackDirection = isRtl ? -1 : 1;

      section.dataset.cinematicDirection = isRtl ? "rtl" : "ltr";
      section.style.setProperty("--logo-static-opacity", Math.max(0.16, 1 - stackEnter).toFixed(4));
      section.style.setProperty("--title-opacity", (titleEnter * (1 - titleExit)).toFixed(4));
      section.style.setProperty("--title-x", `${(titleDirection * mix(16, 0, titleEnter) + titleDirection * titleExit * 18).toFixed(2)}vw`);
      section.style.setProperty("--title-y", `${(-titleExit * 12).toFixed(2)}vh`);
      section.style.setProperty("--title-line-one", `${((1 - titleEnter) * 70).toFixed(2)}px`);
      section.style.setProperty("--title-line-two", `${((1 - titleEnter) * 120).toFixed(2)}px`);
      section.style.setProperty("--stack-opacity", (stackEnter * (1 - stackExit)).toFixed(4));
      section.style.setProperty("--stack-shift-x", `${(stackDirection * mix(36, -38, stackTravel)).toFixed(2)}vw`);
      section.style.setProperty("--stack-word-y", `${mix(90, -70, stackTravel).toFixed(2)}px`);
      section.style.setProperty("--statement-opacity", (statementEnter * (1 - statementExit)).toFixed(4));
      section.style.setProperty("--statement-scale", mix(0.92, 1, statementEnter).toFixed(4));
      section.style.setProperty("--statement-y", `${mix(70, -55, statementExit).toFixed(2)}px`);
      section.style.setProperty("--transition-progress", transition.toFixed(4));
      section.style.setProperty("--film-progress", progress.toFixed(4));
    };

    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    document.documentElement.classList.add("motion-ready");
    const revealTargets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -7%" },
    );

    revealTargets.forEach((target) => {
      if (reducedMotion) target.classList.add("is-revealed");
      else revealObserver.observe(target);
    });

    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.cancelAnimationFrame(frame);
      revealObserver.disconnect();
      document.documentElement.classList.remove("motion-ready");
    };
  }, []);

  return sectionRef;
}

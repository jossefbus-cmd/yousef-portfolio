"use client";

import { useEffect, useRef } from "react";
import { cinematicTimeline } from "../data/cinematicTimeline";
import { chapterProgress } from "../domain/CinematicChapter";

function ease(value: number) {
  return 1 - Math.pow(1 - value, 3);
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
      const progress = reducedMotion
        ? 0.32
        : Math.min(1, Math.max(0, -bounds.top / travel));
      const isRtl = document.documentElement.dir === "rtl";

      const logoDraw = ease(chapterProgress(progress, cinematicTimeline.logoDraw));
      const logoFill = ease(chapterProgress(progress, cinematicTimeline.logoFill));
      const sceneMove = ease(chapterProgress(progress, cinematicTimeline.sceneMove));
      const copyEnter = ease(chapterProgress(progress, cinematicTimeline.copyEnter));
      const copyExit = ease(chapterProgress(progress, cinematicTimeline.copyExit));
      const trackEnter = ease(chapterProgress(progress, cinematicTimeline.trackEnter));
      const trackExit = ease(chapterProgress(progress, cinematicTimeline.trackExit));
      const statementEnter = ease(chapterProgress(progress, cinematicTimeline.statementEnter));
      const statementExit = ease(chapterProgress(progress, cinematicTimeline.statementExit));
      const tunnel = ease(chapterProgress(progress, cinematicTimeline.tunnel));
      const flash = chapterProgress(progress, cinematicTimeline.flash);
      const direction = isRtl ? 1 : -1;
      const normalSceneLeft = isRtl ? 28 : 72;
      const sceneLeft = 50 + (normalSceneLeft - 50) * sceneMove * (1 - tunnel);

      section.style.setProperty("--logo-progress", logoDraw.toFixed(4));
      section.style.setProperty("--logo-clip", `${(100 - logoDraw * 100).toFixed(2)}%`);
      section.style.setProperty("--logo-scan-y", `${(logoDraw * 100).toFixed(2)}%`);
      section.style.setProperty("--logo-fill-opacity", logoFill.toFixed(4));
      section.style.setProperty("--scene-left", `${sceneLeft.toFixed(2)}%`);
      section.style.setProperty("--scene-scale", (0.62 + sceneMove * 0.38 + tunnel * 4.5).toFixed(4));
      section.style.setProperty("--scene-rotate", `${((1 - sceneMove) * -8 + tunnel * 24).toFixed(2)}deg`);
      section.style.setProperty("--scene-opacity", Math.max(0, 1 - flash).toFixed(4));
      section.style.setProperty("--objects-opacity", (sceneMove * (1 - tunnel)).toFixed(4));
      section.style.setProperty("--objects-y", `${((1 - sceneMove) * 90 - tunnel * 170).toFixed(2)}px`);
      section.style.setProperty("--copy-opacity", (copyEnter * (1 - copyExit)).toFixed(4));
      section.style.setProperty("--copy-y", `${((1 - copyEnter) * 90 - copyExit * 95).toFixed(2)}px`);
      section.style.setProperty("--bottom-opacity", (copyEnter * (1 - trackEnter)).toFixed(4));
      section.style.setProperty("--track-opacity", (trackEnter * (1 - trackExit)).toFixed(4));
      section.style.setProperty("--track-x", `${direction * ((1 - trackEnter) * 82 - trackExit * 110)}vw`);
      section.style.setProperty("--statement-opacity", (statementEnter * (1 - statementExit)).toFixed(4));
      section.style.setProperty("--statement-y", `${((1 - statementEnter) * 80 - statementExit * 100).toFixed(2)}px`);
      section.style.setProperty("--tunnel-opacity", tunnel.toFixed(4));
      section.style.setProperty("--tunnel-scale", (0.28 + tunnel * 5.8).toFixed(4));
      section.style.setProperty("--tunnel-rotate", `${(tunnel * 36).toFixed(2)}deg`);
      section.style.setProperty("--film-flash", Math.sin(flash * Math.PI).toFixed(4));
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

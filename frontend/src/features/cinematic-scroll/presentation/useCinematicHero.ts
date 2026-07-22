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
      const progress = reducedMotion ? 0.4 : Math.min(1, Math.max(0, -bounds.top / travel));
      const isRtl = document.documentElement.dir === "rtl";
      const direction = isRtl ? -1 : 1;

      const inkDraw = ease(chapterProgress(progress, cinematicTimeline.inkDraw));
      const follow = 1 - ease(chapterProgress(progress, cinematicTimeline.cameraPullBack));
      const pullBack = ease(chapterProgress(progress, cinematicTimeline.cameraPullBack));
      const settle = ease(chapterProgress(progress, cinematicTimeline.logoSettle));
      const titleEnter = ease(chapterProgress(progress, cinematicTimeline.titleEnter));
      const titleExit = ease(chapterProgress(progress, cinematicTimeline.titleExit));
      const stackEnter = ease(chapterProgress(progress, cinematicTimeline.stackEnter));
      const stackTravel = ease(chapterProgress(progress, cinematicTimeline.stackTravel));
      const stackExit = ease(chapterProgress(progress, cinematicTimeline.stackExit));
      const statementEnter = ease(chapterProgress(progress, cinematicTimeline.statementEnter));
      const portal = ease(chapterProgress(progress, cinematicTimeline.portal));
      const flash = chapterProgress(progress, cinematicTimeline.flash);

      let cameraX = 0;
      let cameraY = 0;
      const path = section.querySelector<SVGPathElement>(".drawn-logo__ink");
      const sparks = section.querySelectorAll<SVGCircleElement>(".drawn-logo__spark, .drawn-logo__spark-halo");
      if (path && path.getTotalLength() > 0) {
        const point = path.getPointAtLength(path.getTotalLength() * inkDraw);
        sparks.forEach((spark) => {
          spark.setAttribute("cx", point.x.toFixed(2));
          spark.setAttribute("cy", point.y.toFixed(2));
        });
        const viewBoxX = 0.704196 * point.x - 51.228026;
        const viewBoxY = 0.704196 * point.y - 35.252047;
        cameraX = (0.5 - viewBoxX / 969) * 72 * follow;
        cameraY = (0.5 - viewBoxY / 662) * 72 * follow;
      }

      const titleVisibility = titleEnter * (1 - titleExit);
      const stackVisibility = stackEnter * (1 - stackExit);
      const logoSceneScale = mix(1, 0.48, settle) * mix(1, 0.16, portal);
      const logoSceneX = direction * mix(0, 31, settle) * (1 - portal);
      const cameraScale = mix(4.8, 2.15, inkDraw) * mix(1, 1 / 2.15, pullBack);

      section.style.setProperty("--ink-progress", inkDraw.toFixed(4));
      section.style.setProperty("--ink-opacity", Math.max(0, 1 - portal).toFixed(4));
      section.style.setProperty("--logo-fill-opacity", settle.toFixed(4));
      section.style.setProperty("--spark-opacity", Math.max(0, 1 - pullBack).toFixed(4));
      section.style.setProperty("--camera-x", `${cameraX.toFixed(2)}vw`);
      section.style.setProperty("--camera-y", `${cameraY.toFixed(2)}vh`);
      section.style.setProperty("--camera-scale", cameraScale.toFixed(4));
      section.style.setProperty("--logo-scene-x", `${logoSceneX.toFixed(2)}vw`);
      section.style.setProperty("--logo-scene-y", `${(-titleExit * 14 - portal * 28).toFixed(2)}vh`);
      section.style.setProperty("--logo-scene-scale", logoSceneScale.toFixed(4));
      section.style.setProperty("--logo-scene-rotate", `${(settle * direction * -8 + portal * 52).toFixed(2)}deg`);
      section.style.setProperty("--title-opacity", titleVisibility.toFixed(4));
      section.style.setProperty("--title-x", `${(direction * (1 - titleEnter) * -13).toFixed(2)}vw`);
      section.style.setProperty("--title-y", `${(-titleExit * 18).toFixed(2)}vh`);
      section.style.setProperty("--stack-opacity", stackVisibility.toFixed(4));
      section.style.setProperty("--stack-camera-z", `${mix(-1150, 520, stackTravel).toFixed(2)}px`);
      section.style.setProperty("--stack-camera-x", `${(direction * mix(32, -24, stackTravel)).toFixed(2)}vw`);
      section.style.setProperty("--stack-rotate-y", `${(direction * mix(-14, 12, stackTravel)).toFixed(2)}deg`);
      section.style.setProperty("--statement-opacity", (statementEnter * (1 - portal)).toFixed(4));
      section.style.setProperty("--statement-scale", mix(0.72, 1.08, statementEnter).toFixed(4));
      section.style.setProperty("--portal-opacity", portal.toFixed(4));
      section.style.setProperty("--portal-scale", mix(0.03, 7.2, portal).toFixed(4));
      section.style.setProperty("--portal-rotate", `${(portal * 70).toFixed(2)}deg`);
      section.style.setProperty("--film-flash", Math.sin(flash * Math.PI).toFixed(4));
      section.style.setProperty("--film-progress", progress.toFixed(4));
      section.style.setProperty("--nav-opacity", mix(0.45, 1, pullBack).toFixed(4));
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

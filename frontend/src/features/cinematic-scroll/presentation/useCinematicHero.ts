"use client";

import { useEffect, useRef } from "react";
import { cinematicDirectionProfiles } from "../data/cinematicDirectionProfiles";
import { cinematicTimeline } from "../data/cinematicTimeline";
import { chapterProgress } from "../domain/CinematicChapter";

function ease(value: number) {
  return 1 - Math.pow(1 - value, 3);
}

function mix(from: number, to: number, progress: number) {
  return from + (to - from) * progress;
}

type ActiveStroke = {
  path: SVGPathElement;
  distance: number;
};

function drawLogo(paths: SVGPathElement[], progress: number): ActiveStroke | null {
  const lengths = paths.map((path) => path.getTotalLength());
  const totalLength = lengths.reduce((sum, length) => sum + length, 0);
  let remaining = totalLength * progress;
  let active: ActiveStroke | null = null;

  paths.forEach((path, index) => {
    const length = lengths[index];
    const localDistance = Math.min(length, Math.max(0, remaining));
    const localProgress = length ? localDistance / length : 0;
    path.style.strokeDashoffset = (1 - localProgress).toFixed(4);
    if (remaining >= 0 && remaining <= length) active = { path, distance: localDistance };
    remaining -= length;
  });

  if (!active && paths.length && progress >= 1) {
    const path = paths[paths.length - 1];
    active = { path, distance: path.getTotalLength() };
  }

  return active;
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
      const progress = reducedMotion ? 0.49 : Math.min(1, Math.max(0, -bounds.top / travel));
      const direction = document.documentElement.dir === "rtl" ? "rtl" : "ltr";
      const profile = cinematicDirectionProfiles[direction];

      const inkDraw = ease(chapterProgress(progress, cinematicTimeline.inkDraw));
      const pullBack = ease(chapterProgress(progress, cinematicTimeline.cameraPullBack));
      const follow = 1 - pullBack;
      const settle = ease(chapterProgress(progress, cinematicTimeline.logoSettle));
      const titleEnter = ease(chapterProgress(progress, cinematicTimeline.titleEnter));
      const titleExit = ease(chapterProgress(progress, cinematicTimeline.titleExit));
      const stackEnter = ease(chapterProgress(progress, cinematicTimeline.stackEnter));
      const stackTravel = ease(chapterProgress(progress, cinematicTimeline.stackTravel));
      const stackExit = ease(chapterProgress(progress, cinematicTimeline.stackExit));
      const statementEnter = ease(chapterProgress(progress, cinematicTimeline.statementEnter));
      const portal = ease(chapterProgress(progress, cinematicTimeline.portal));
      const flash = chapterProgress(progress, cinematicTimeline.flash);
      const paths = Array.from(section.querySelectorAll<SVGPathElement>(".coded-logo__stroke"));
      const activeStroke = drawLogo(paths, reducedMotion ? 1 : inkDraw);

      let cameraX = 0;
      let cameraY = 0;
      let cameraRotateX = 0;
      let cameraRotateY = 0;
      let cameraRotateZ = 0;

      if (activeStroke) {
        const pathLength = activeStroke.path.getTotalLength();
        const point = activeStroke.path.getPointAtLength(activeStroke.distance);
        const nextPoint = activeStroke.path.getPointAtLength(Math.min(pathLength, activeStroke.distance + 5));
        const tangent = Math.atan2(nextPoint.y - point.y, nextPoint.x - point.x) * 180 / Math.PI;
        section.querySelectorAll<SVGCircleElement>(".coded-logo__spark, .coded-logo__spark-halo").forEach((spark) => {
          spark.setAttribute("cx", point.x.toFixed(2));
          spark.setAttribute("cy", point.y.toFixed(2));
        });
        cameraX = (0.5 - point.x / 1000) * profile.cameraFollowX * follow;
        cameraY = (0.5 - point.y / 700) * profile.cameraFollowY * follow;
        cameraRotateX = (0.5 - point.y / 700) * 13 * follow;
        cameraRotateY = (point.x / 1000 - 0.5) * 17 * follow + profile.cameraYaw * follow;
        cameraRotateZ = tangent * profile.cameraBank * follow;
      }

      const cameraZ = follow * (mix(640, 1260, inkDraw) + Math.sin(inkDraw * Math.PI * 4) * 95);
      const titleVisibility = titleEnter * (1 - titleExit);
      const stackVisibility = stackEnter * (1 - stackExit);
      const logoSceneScale = mix(1, 0.48, settle) * mix(1, 0.16, portal);

      section.dataset.cinematicDirection = direction;
      section.style.setProperty("--ink-opacity", Math.max(0, 1 - portal).toFixed(4));
      section.style.setProperty("--logo-fill-opacity", settle.toFixed(4));
      section.style.setProperty("--spark-opacity", Math.max(0, 1 - pullBack).toFixed(4));
      section.style.setProperty("--camera-x", `${cameraX.toFixed(2)}vw`);
      section.style.setProperty("--camera-y", `${cameraY.toFixed(2)}vh`);
      section.style.setProperty("--camera-z", `${cameraZ.toFixed(2)}px`);
      section.style.setProperty("--camera-rotate-x", `${cameraRotateX.toFixed(2)}deg`);
      section.style.setProperty("--camera-rotate-y", `${cameraRotateY.toFixed(2)}deg`);
      section.style.setProperty("--camera-rotate-z", `${cameraRotateZ.toFixed(2)}deg`);
      section.style.setProperty("--logo-scene-x", `${(profile.logoDockX * settle * (1 - portal)).toFixed(2)}vw`);
      section.style.setProperty("--logo-scene-y", `${(-titleExit * 14 - portal * 28).toFixed(2)}vh`);
      section.style.setProperty("--logo-scene-scale", logoSceneScale.toFixed(4));
      section.style.setProperty("--logo-scene-rotate", `${(profile.logoDockRotate * settle + portal * 52).toFixed(2)}deg`);
      section.style.setProperty("--title-opacity", titleVisibility.toFixed(4));
      section.style.setProperty("--title-x", `${mix(profile.titleEnterX, 0, titleEnter).toFixed(2)}vw`);
      section.style.setProperty("--title-y", `${(-titleExit * 18).toFixed(2)}vh`);
      section.style.setProperty("--title-exit-x", `${(profile.titleExitX * titleExit).toFixed(2)}vw`);
      section.style.setProperty("--stack-opacity", stackVisibility.toFixed(4));
      section.style.setProperty("--stack-camera-z", `${mix(-1150, 520, stackTravel).toFixed(2)}px`);
      section.style.setProperty("--stack-camera-x", `${mix(profile.stackFromX, profile.stackToX, stackTravel).toFixed(2)}vw`);
      section.style.setProperty("--stack-rotate-y", `${mix(profile.stackFromYaw, profile.stackToYaw, stackTravel).toFixed(2)}deg`);
      section.style.setProperty("--statement-opacity", (statementEnter * (1 - portal)).toFixed(4));
      section.style.setProperty("--statement-scale", mix(0.72, 1.08, statementEnter).toFixed(4));
      section.style.setProperty("--portal-opacity", portal.toFixed(4));
      section.style.setProperty("--portal-scale", mix(0.03, 7.2, portal).toFixed(4));
      section.style.setProperty("--portal-rotate", `${(portal * 70).toFixed(2)}deg`);
      section.style.setProperty("--film-flash", Math.sin(flash * Math.PI).toFixed(4));
      section.style.setProperty("--film-progress", progress.toFixed(4));
      section.style.setProperty("--nav-opacity", mix(0.38, 1, pullBack).toFixed(4));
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

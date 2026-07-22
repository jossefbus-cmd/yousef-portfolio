"use client";

import { useEffect, useRef } from "react";

export function useHorizontalJourney<T extends HTMLElement>() {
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
      const progress = reducedMotion ? 0 : Math.min(1, Math.max(0, -bounds.top / travel));
      section.style.setProperty("--about-progress", progress.toFixed(4));
      section.style.setProperty("--about-shift", `${(-progress * 100).toFixed(2)}vw`);
      section.style.setProperty("--about-tilt", `${(Math.sin(progress * Math.PI) * -2.8).toFixed(2)}deg`);
    };

    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return sectionRef;
}

"use client";

import { useEffect, useRef } from "react";
import { sceneConfig } from "../data/sceneConfig";
import type { SpaceParticle } from "../domain/SpaceParticle";

type ProjectedParticle = {
  x: number;
  y: number;
  alpha: number;
  size: number;
};

function seededRandom(seed: number) {
  let value = seed;
  return () => {
    value = (value * 9301 + 49297) % 233280;
    return value / 233280;
  };
}

function createParticles(): SpaceParticle[] {
  const random = seededRandom(2065);
  return Array.from({ length: sceneConfig.particleCount }, () => ({
    x: random() * 2 - 1,
    y: random() * 2 - 1,
    z: random() * sceneConfig.depth,
    size: 0.7 + random() * 1.9,
    speed: 0.55 + random() * 0.85,
    phase: random() * Math.PI * 2,
  }));
}

export function ImmersiveScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d", { alpha: true });
    if (!context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const particles = createParticles();
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const projected: ProjectedParticle[] = [];
    let width = 0;
    let height = 0;
    let scrollProgress = 0;
    let frame = 0;
    let sceneVisible = true;

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, sceneConfig.maxPixelRatio);
      width = Math.max(1, bounds.width);
      height = Math.max(1, bounds.height);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    const updatePointer = (event: PointerEvent) => {
      pointer.targetX = event.clientX / window.innerWidth - 0.5;
      pointer.targetY = event.clientY / window.innerHeight - 0.5;
    };

    const updateScroll = () => {
      scrollProgress = Math.min(1.5, window.scrollY / Math.max(1, window.innerHeight));
    };

    const drawOrbit = (
      centerX: number,
      centerY: number,
      radius: number,
      flatten: number,
      phase: number,
      color: string,
    ) => {
      context.beginPath();
      for (let index = 0; index <= sceneConfig.orbitSegments; index += 1) {
        const angle = (index / sceneConfig.orbitSegments) * Math.PI * 2 + phase;
        const depth = 360 + Math.sin(angle) * 115;
        const scale = sceneConfig.fieldOfView / (sceneConfig.fieldOfView + depth);
        const x = centerX + (Math.cos(angle) * radius + pointer.x * 70) * scale;
        const y = centerY + (Math.sin(angle) * radius * flatten + pointer.y * 55) * scale;
        if (index === 0) context.moveTo(x, y);
        else context.lineTo(x, y);
      }
      context.strokeStyle = color;
      context.lineWidth = 1;
      context.stroke();
    };

    const draw = (time = 0) => {
      frame = 0;
      if (!sceneVisible && !reducedMotion) return;

      pointer.x += (pointer.targetX - pointer.x) * 0.055;
      pointer.y += (pointer.targetY - pointer.y) * 0.055;
      context.clearRect(0, 0, width, height);

      const isLight = document.documentElement.dataset.theme === "light";
      const isRtl = document.documentElement.dir === "rtl";
      const centerX = width * (isRtl ? 0.29 : 0.71);
      const centerY = height * 0.51;
      const elapsed = reducedMotion ? 0 : time * 0.022;
      const pointColor = isLight ? "43, 133, 211" : "98, 176, 255";
      const silverColor = isLight ? "21, 58, 93" : "218, 235, 247";

      context.globalCompositeOperation = isLight ? "multiply" : "screen";
      drawOrbit(centerX, centerY, Math.min(width, height) * 0.48, 0.34, elapsed * 0.0016, `rgba(${pointColor}, 0.22)`);
      drawOrbit(centerX, centerY, Math.min(width, height) * 0.38, 0.5, -elapsed * 0.0012 + 1.3, `rgba(${silverColor}, 0.13)`);
      drawOrbit(centerX, centerY, Math.min(width, height) * 0.29, 0.24, elapsed * 0.002 + 2.1, `rgba(${pointColor}, 0.16)`);

      projected.length = 0;
      particles.forEach((particle) => {
        const movingDepth = ((particle.z - elapsed * particle.speed - scrollProgress * 95) % sceneConfig.depth + sceneConfig.depth) % sceneConfig.depth;
        const scale = sceneConfig.fieldOfView / (sceneConfig.fieldOfView + movingDepth);
        const drift = Math.sin(time * 0.00045 + particle.phase) * 0.035;
        const x = width * 0.5 + (particle.x + drift + pointer.x * (0.18 + scale * 0.2)) * width * 0.62 * scale;
        const y = height * 0.5 + (particle.y + pointer.y * (0.14 + scale * 0.15)) * height * 0.72 * scale;
        const alpha = Math.max(0.08, (1 - movingDepth / sceneConfig.depth) * 0.72);
        projected.push({ x, y, alpha, size: particle.size * (0.6 + scale * 1.35) });
      });

      projected.forEach((particle, index) => {
        const neighbor = projected[(index + 11) % projected.length];
        const distance = Math.hypot(particle.x - neighbor.x, particle.y - neighbor.y);
        if (distance < sceneConfig.connectionDistance) {
          context.beginPath();
          context.moveTo(particle.x, particle.y);
          context.lineTo(neighbor.x, neighbor.y);
          context.strokeStyle = `rgba(${pointColor}, ${(1 - distance / sceneConfig.connectionDistance) * 0.13})`;
          context.lineWidth = 0.7;
          context.stroke();
        }
      });

      projected.forEach((particle) => {
        context.beginPath();
        context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        context.fillStyle = `rgba(${pointColor}, ${particle.alpha})`;
        context.fill();
      });

      context.globalCompositeOperation = "source-over";
      if (!reducedMotion) frame = window.requestAnimationFrame(draw);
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

    const sceneObserver = new IntersectionObserver(([entry]) => {
      sceneVisible = entry?.isIntersecting ?? true;
      if (sceneVisible && !frame && !reducedMotion) frame = window.requestAnimationFrame(draw);
    });

    resize();
    updateScroll();
    sceneObserver.observe(canvas);
    window.addEventListener("pointermove", updatePointer, { passive: true });
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", updateScroll, { passive: true });
    draw();

    return () => {
      window.removeEventListener("pointermove", updatePointer);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", updateScroll);
      window.cancelAnimationFrame(frame);
      revealObserver.disconnect();
      sceneObserver.disconnect();
      document.documentElement.classList.remove("motion-ready");
    };
  }, []);

  return <canvas aria-hidden="true" className="immersive-scene" ref={canvasRef} />;
}

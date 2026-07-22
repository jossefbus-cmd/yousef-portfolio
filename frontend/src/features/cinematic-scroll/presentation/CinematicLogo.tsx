"use client";

import { useEffect, useState } from "react";

type CinematicLogoProps = {
  alt: string;
};

export function CinematicLogo({ alt }: CinematicLogoProps) {
  const [pathData, setPathData] = useState("");

  useEffect(() => {
    let active = true;

    fetch("/yousef-portfolio.svg")
      .then((response) => response.text())
      .then((source) => {
        if (!active) return;
        const documentNode = new DOMParser().parseFromString(source, "image/svg+xml");
        setPathData(documentNode.querySelector("path")?.getAttribute("d") ?? "");
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <figure className="drawn-logo" role="img" aria-label={alt}>
      <svg viewBox="0 0 969 662" aria-hidden="true">
        <defs>
          <filter id="ink-glow" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="7" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <g transform="matrix(1,0,0,1,-258.746806,-156.74182)">
          <g transform="matrix(0.704196,0,0,0.704196,207.51878,121.489773)">
            <path className="drawn-logo__echo" d={pathData} pathLength="1" />
            <path className="drawn-logo__ink" d={pathData} pathLength="1" />
            <path className="drawn-logo__fill" d={pathData} />
            <circle className="drawn-logo__spark-halo" r="22" />
            <circle className="drawn-logo__spark" r="7" />
          </g>
        </g>
      </svg>
      <span className="drawn-logo__caption" aria-hidden="true">YOUSEF / CREATIVE DEVELOPER</span>
    </figure>
  );
}

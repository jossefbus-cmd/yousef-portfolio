import { codedLogoFillPath, codedLogoStrokes } from "../data/codedLogoPaths";

type CinematicLogoProps = {
  alt: string;
};

export function CinematicLogo({ alt }: CinematicLogoProps) {
  return (
    <figure className="coded-logo" role="img" aria-label={alt}>
      <svg viewBox="0 0 1000 700" aria-hidden="true">
        <defs>
          <filter id="coded-ink-glow" x="-35%" y="-35%" width="170%" height="170%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id="coded-spark" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.34" stopColor="#9bd6ff" />
            <stop offset="1" stopColor="#2b85d3" stopOpacity="0" />
          </radialGradient>
        </defs>

        <path className="coded-logo__fill" d={codedLogoFillPath} />
        {codedLogoStrokes.map((stroke, index) => (
          <path
            className={`coded-logo__stroke coded-logo__stroke--${stroke.kind}`}
            d={stroke.d}
            data-segment={index}
            key={`${stroke.kind}-${index}`}
            pathLength="1"
          />
        ))}
        <circle className="coded-logo__spark-halo" r="34" />
        <circle className="coded-logo__spark" r="8" />
      </svg>
    </figure>
  );
}

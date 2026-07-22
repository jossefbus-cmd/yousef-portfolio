type CinematicLogoProps = {
  alt: string;
};

export function CinematicLogo({ alt }: CinematicLogoProps) {
  return (
    <div className="cinematic-logo">
      <img
        aria-hidden="true"
        className="cinematic-logo__ghost"
        src="/yousef-portfolio.svg"
        width="969"
        height="662"
        alt=""
      />
      <img
        className="cinematic-logo__fill"
        src="/yousef-portfolio.svg"
        width="969"
        height="662"
        alt={alt}
      />
      <i className="cinematic-logo__scan" aria-hidden="true" />
    </div>
  );
}

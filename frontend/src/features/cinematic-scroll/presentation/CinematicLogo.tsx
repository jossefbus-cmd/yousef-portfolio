type CinematicLogoProps = {
  alt: string;
};

export function CinematicLogo({ alt }: CinematicLogoProps) {
  return (
    <figure className="original-logo">
      <img src="/yousef-portfolio.svg" alt={alt} width="969" height="662" />
    </figure>
  );
}

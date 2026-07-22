export function BrandLogo({ alt, compact = false }: { alt: string; compact?: boolean }) {
  return (
    <a className={compact ? "brand-logo brand-logo--compact" : "brand-logo"} href="/" aria-label={alt}>
      <img src="/yousef-portfolio.svg" alt={alt} width="969" height="662" />
      <span aria-hidden="true">YOUSEF</span>
    </a>
  );
}

type ArrowDirection = "down" | "left" | "right" | "up" | "up-right";

export function ArrowIcon({
  className = "",
  direction = "right",
}: {
  className?: string;
  direction?: ArrowDirection;
}) {
  const classes = ["ui-arrow", `ui-arrow--${direction}`, className]
    .filter(Boolean)
    .join(" ");

  return <span aria-hidden="true" className={classes} />;
}

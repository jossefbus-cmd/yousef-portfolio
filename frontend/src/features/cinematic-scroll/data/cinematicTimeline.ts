import type { CinematicChapter } from "../domain/CinematicChapter";

export const cinematicTimeline = {
  titleEnter: [0.06, 0.22],
  titleExit: [0.34, 0.47],
  stackEnter: [0.41, 0.55],
  stackTravel: [0.46, 0.7],
  stackExit: [0.67, 0.79],
  statementEnter: [0.75, 0.86],
  statementExit: [0.89, 0.96],
  transition: [0.9, 1],
} satisfies Record<string, CinematicChapter>;

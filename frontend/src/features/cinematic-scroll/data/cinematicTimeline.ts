import type { CinematicChapter } from "../domain/CinematicChapter";

export const cinematicTimeline = {
  inkDraw: [0.01, 0.34],
  cameraPullBack: [0.33, 0.44],
  logoSettle: [0.39, 0.49],
  titleEnter: [0.44, 0.54],
  titleExit: [0.59, 0.68],
  stackEnter: [0.64, 0.72],
  stackTravel: [0.66, 0.84],
  stackExit: [0.81, 0.89],
  statementEnter: [0.85, 0.92],
  portal: [0.91, 1],
  flash: [0.97, 1],
} satisfies Record<string, CinematicChapter>;

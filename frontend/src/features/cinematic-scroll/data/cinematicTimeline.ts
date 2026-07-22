import type { CinematicChapter } from "../domain/CinematicChapter";

export const cinematicTimeline = {
  inkDraw: [0.01, 0.3],
  cameraFollow: [0.01, 0.22],
  cameraPullBack: [0.2, 0.36],
  logoSettle: [0.29, 0.42],
  titleEnter: [0.32, 0.43],
  titleExit: [0.47, 0.56],
  stackEnter: [0.51, 0.61],
  stackTravel: [0.55, 0.76],
  stackExit: [0.72, 0.81],
  statementEnter: [0.76, 0.85],
  portal: [0.82, 1],
  flash: [0.95, 1],
} satisfies Record<string, CinematicChapter>;

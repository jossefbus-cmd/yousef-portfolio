import type { CinematicChapter } from "../domain/CinematicChapter";

export const cinematicTimeline = {
  logoDraw: [0.01, 0.16],
  logoFill: [0.11, 0.22],
  sceneMove: [0.15, 0.31],
  copyEnter: [0.2, 0.35],
  copyExit: [0.42, 0.54],
  trackEnter: [0.47, 0.57],
  trackExit: [0.64, 0.72],
  statementEnter: [0.65, 0.75],
  statementExit: [0.79, 0.87],
  tunnel: [0.73, 0.96],
  flash: [0.92, 1],
} satisfies Record<string, CinematicChapter>;

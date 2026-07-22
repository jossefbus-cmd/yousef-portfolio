export type CinematicChapter = readonly [start: number, end: number];

export function chapterProgress(progress: number, chapter: CinematicChapter) {
  const [start, end] = chapter;
  return Math.min(1, Math.max(0, (progress - start) / (end - start)));
}

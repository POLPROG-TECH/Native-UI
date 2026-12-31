const MS_PER_SECOND = 1000;

export interface MarqueeScrollPlan {
  distance: number;
  durationMs: number;
}

export function planMarqueeScroll(overflow: number, gap: number, speed: number): MarqueeScrollPlan {
  const distance = overflow + gap;

  return { distance, durationMs: (distance / speed) * MS_PER_SECOND };
}

export function shouldMarqueeScroll(
  textWidth: number,
  containerWidth: number,
  overflowTolerance: number,
): boolean {
  return containerWidth > 0 && textWidth > 0 && textWidth - containerWidth > overflowTolerance;
}

let hiddenAt = Number.NEGATIVE_INFINITY;

export function noteTooltipHidden(): void {
  hiddenAt = Date.now();
}

/**
 * Whether a tooltip was on the screen a moment ago. Someone who reads the hints
 * of a toolbar one by one should not wait for each of them.
 */
export function wasTooltipJustShown(withinMs: number): boolean {
  const passedMs = Date.now() - hiddenAt;

  /* The clock of a device may be set back. */
  return passedMs >= 0 && passedMs < withinMs;
}

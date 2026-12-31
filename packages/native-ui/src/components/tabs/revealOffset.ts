export interface TabSpan {
  x: number;
  width: number;
}

export interface RevealInput {
  tab: TabSpan;
  offset: number;
  viewportWidth: number;
  contentWidth: number;
  inset: number;
}

export function maxScrollOffset(contentWidth: number, viewportWidth: number): number {
  return Math.max(0, contentWidth - viewportWidth);
}

export function resolveRevealOffset(input: RevealInput): number | null {
  const { tab, offset, viewportWidth, contentWidth, inset } = input;
  const cutOnLeft = tab.x < offset;
  const cutOnRight = tab.x + tab.width > offset + viewportWidth;

  if (!cutOnLeft && !cutOnRight) {
    return null;
  }

  const target = cutOnLeft ? tab.x - inset : tab.x + tab.width + inset - viewportWidth;

  return Math.min(Math.max(target, 0), maxScrollOffset(contentWidth, viewportWidth));
}

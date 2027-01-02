import type { ComponentRef } from 'react';
import type { View } from 'react-native';

export type ViewRef = ComponentRef<typeof View>;

/** The part of a host view that is needed to measure it; any mounted `View` has it. */
export interface MeasurableView {
  measure: ViewRef['measure'];
}

export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export function isSameRect(a: Rect | undefined, b: Rect): boolean {
  return a?.x === b.x && a.y === b.y && a.width === b.width && a.height === b.height;
}

export function measureInWindow(
  view: Pick<ViewRef, 'measureInWindow'>,
  onMeasured: (frame: Rect) => void,
): void {
  view.measureInWindow((...[x, y, width, height]) => onMeasured({ x, y, width, height }));
}

/** The keyboard reports its position in screen coordinates, not in window ones. */
export function measureOnScreen(view: MeasurableView, onMeasured: (frame: Rect) => void): void {
  view.measure((...[, , width, height, x, y]) => onMeasured({ x, y, width, height }));
}

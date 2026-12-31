import { isWeb } from '../../utils/platform';
import { maxScrollOffset, resolveRevealOffset, type TabSpan } from './revealOffset';

export interface RowGeometry {
  spans: Map<string, TabSpan>;
  viewportWidth: number;
  contentWidth: number;
  reportedX: number | null;
}

export function createRowGeometry(): RowGeometry {
  return { spans: new Map(), viewportWidth: 0, contentWidth: 0, reportedX: null };
}

function isReversed(geometry: RowGeometry, values: ReadonlyArray<string>): boolean {
  const first = geometry.spans.get(values[0] ?? '');
  const last = geometry.spans.get(values[values.length - 1] ?? '');

  return first !== undefined && last !== undefined && first.x > last.x;
}

/**
 * Browsers count a right-to-left row from its right edge with negative numbers;
 * React Native counts from the left edge.
 */
function browserShift(geometry: RowGeometry, reversed: boolean): number {
  return isWeb() && reversed ? maxScrollOffset(geometry.contentWidth, geometry.viewportWidth) : 0;
}

function currentOffset(geometry: RowGeometry, reversed: boolean): number {
  if (geometry.reportedX !== null) {
    return geometry.reportedX + browserShift(geometry, reversed);
  }

  return reversed ? maxScrollOffset(geometry.contentWidth, geometry.viewportWidth) : 0;
}

export interface RevealTarget {
  values: ReadonlyArray<string>;
  selected: string;
  inset: number;
}

export function scrollTargetFor(geometry: RowGeometry, reveal: RevealTarget): number | null {
  const { values, selected, inset } = reveal;
  const tab = geometry.spans.get(selected);
  const { viewportWidth, contentWidth } = geometry;

  if (!tab || viewportWidth === 0 || contentWidth === 0) {
    return null;
  }

  const reversed = isReversed(geometry, values);
  const offset = currentOffset(geometry, reversed);
  const target = resolveRevealOffset({ tab, offset, viewportWidth, contentWidth, inset });

  return target === null ? null : target - browserShift(geometry, reversed);
}

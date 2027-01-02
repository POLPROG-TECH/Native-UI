import { devWarn } from '../../utils/devWarn';
import { lowestRest, type SheetRests } from './sheetGesture';

/** Points, or a share of the screen below the status bar. */
export type SheetSnapPoint = number | `${number}%`;

const PERCENT = 100;

function heightOf(snapPoint: SheetSnapPoint, areaHeight: number): number {
  const height =
    typeof snapPoint === 'number' ? snapPoint : (parseFloat(snapPoint) / PERCENT) * areaHeight;

  return Math.min(Math.max(height, 0), areaHeight);
}

function isRising(heights: ReadonlyArray<number>): boolean {
  return heights.every((height, index) => height >= (heights[index - 1] ?? 0));
}

/** @returns The heights in points, from the lowest to the highest. */
export function resolveSnapHeights(
  snapPoints: ReadonlyArray<SheetSnapPoint>,
  areaHeight: number,
): ReadonlyArray<number> {
  return snapPoints.map((snapPoint) => heightOf(snapPoint, areaHeight));
}

export function warnAboutOrder(heights: ReadonlyArray<number>): void {
  if (!isRising(heights)) {
    devWarn('BottomSheet: `snapPoints` have to go from the lowest to the highest.');
  }
}

/** @returns The height of the sheet, or 0 for one that is as high as its content. */
export function fullHeightOf(heights: ReadonlyArray<number> | undefined): number {
  return heights?.[heights.length - 1] ?? 0;
}

/** A keyboard can make the sheet lower than it wants to be, and the heights stay what they are. */
export function restsOf(heights: ReadonlyArray<number>, sheetHeight: number): SheetRests {
  'worklet';

  return heights.map((height) => Math.max(0, sheetHeight - height));
}

/** @returns Points below the highest place on the lowest snap point; 0 without snap points. */
export function lowestRestOf(
  heights: ReadonlyArray<number> | undefined,
  sheetHeight: number,
): number {
  'worklet';

  return heights ? lowestRest(restsOf(heights, sheetHeight)) : 0;
}

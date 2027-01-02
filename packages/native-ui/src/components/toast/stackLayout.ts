import type { ToastTokens } from '../../tokens/components';

export type StackTokens = Pick<
  ToastTokens,
  'maxVisible' | 'stackPeek' | 'stackScaleStep' | 'stackGap'
>;

export interface StackShape {
  /** Natural heights, the newest toast first; 0 until a toast is measured. */
  heights: ReadonlyArray<number>;
  isExpanded: boolean;
  tokens: StackTokens;
}

export interface ToastPlacement {
  /** Distance from the resting point of the newest toast, away from the edge. */
  offset: number;
  scale: number;
  /** 0 keeps the natural height. */
  height: number;
  /** Older toasts than the stack may show wait invisibly behind it. */
  isVisible: boolean;
  /** Whether the content shows, and not only an edge of the card. */
  isReadable: boolean;
}

function sum(values: ReadonlyArray<number>): number {
  return values.reduce((total, value) => total + value, 0);
}

/**
 * A closed stack gives every card the height of the newest one. With heights of
 * their own the edges would stick out unevenly.
 */
export function placeToast(index: number, shape: StackShape): ToastPlacement {
  const { heights, isExpanded, tokens } = shape;
  const isVisible = index < tokens.maxVisible;
  const ownHeight = heights[index] ?? 0;
  const frontHeight = heights[0] ?? 0;

  if (isExpanded || index === 0) {
    return {
      offset: sum(heights.slice(0, index)) + index * tokens.stackGap,
      scale: 1,
      height: ownHeight,
      isVisible,
      isReadable: isVisible,
    };
  }

  return {
    offset: index * tokens.stackPeek,
    scale: 1 - index * tokens.stackScaleStep,
    height: frontHeight > 0 ? frontHeight : ownHeight,
    isVisible,
    isReadable: false,
  };
}

/** The height of the whole stack, so a pointer in a gap still counts as over it. */
export function measureStack(shape: StackShape): number {
  const count = Math.min(shape.heights.length, shape.tokens.maxVisible);

  if (count === 0) {
    return 0;
  }

  const last = placeToast(count - 1, shape);

  return last.offset + last.height;
}

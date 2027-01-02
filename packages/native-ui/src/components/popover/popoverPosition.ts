import type { Rect } from '../../utils/measureView';
import type { Size } from '../tooltip/tooltipPosition';
import {
  POPOVER_ALIGN,
  POPOVER_PLACEMENT,
  type PopoverAlign,
  type PopoverPlacement,
} from './types';

export interface PopoverInset {
  top: number;
  bottom: number;
  /** The same on the left and on the right. */
  side: number;
}

export interface PopoverPositionInput {
  placement: PopoverPlacement;
  align: PopoverAlign;
  isRightToLeft: boolean;
  /** The trigger, or a point without a size. */
  anchor: Rect;
  /** The width of the card and the height it has when nothing limits it. */
  card: Size;
  window: Size;
  offset: number;
  /** What the card keeps free at the edges of the window. */
  inset: PopoverInset;
  /** The part at both ends of the card that is too round for the arrow. */
  arrowInset: number;
  /** The highest card the app wants. */
  heightLimit: number;
}

export interface PopoverPosition {
  placement: PopoverPlacement;
  /** From the edge of the window the card hangs on: the top one below the anchor, else the bottom one. */
  edgeDistance: number;
  maxHeight: number;
  left: number;
  /** From the left side of the card to the middle of the arrow. */
  arrowX: number;
  /** From the left side of the card to the point it grows from. */
  originX: number;
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(value, max));
}

function edgeDistances({ anchor, window, offset, inset }: PopoverPositionInput) {
  return {
    top: Math.round(Math.max(window.height - anchor.y + offset, inset.bottom)),
    bottom: Math.round(Math.max(anchor.y + anchor.height + offset, inset.top)),
  };
}

function resolveVertical(input: PopoverPositionInput) {
  const { placement, card, window, inset, heightLimit } = input;
  const distance = edgeDistances(input);
  const room = {
    top: window.height - inset.top - distance.top,
    bottom: window.height - inset.bottom - distance.bottom,
  };
  const isBelow = placement === POPOVER_PLACEMENT.bottom;
  const other = isBelow ? POPOVER_PLACEMENT.top : POPOVER_PLACEMENT.bottom;
  const height = Math.min(card.height, heightLimit);
  const stays = room[placement] >= height || room[placement] >= room[other];
  const side = stays ? placement : other;

  return {
    placement: side,
    edgeDistance: distance[side],
    maxHeight: Math.max(0, Math.min(room[side], heightLimit)),
  };
}

function alignedLeft({ align, isRightToLeft, anchor, card }: PopoverPositionInput): number {
  if (align === POPOVER_ALIGN.center) {
    return anchor.x + (anchor.width - card.width) / 2;
  }

  const lineUpLeft = (align === POPOVER_ALIGN.start) !== isRightToLeft;

  return lineUpLeft ? anchor.x : anchor.x + anchor.width - card.width;
}

function resolveHorizontal(input: PopoverPositionInput) {
  const { anchor, card, window, inset, arrowInset } = input;
  const maxLeft = Math.max(inset.side, window.width - inset.side - card.width);
  const left = Math.round(clamp(alignedLeft(input), inset.side, maxLeft));
  const target = anchor.x + anchor.width / 2 - left;
  const arrowLimit = Math.min(arrowInset, card.width / 2);

  return {
    left,
    arrowX: clamp(target, arrowLimit, card.width - arrowLimit),
    originX: Math.round(clamp(target, 0, card.width)),
  };
}

/**
 * The requested side is kept while the card fits there, or when the other side
 * has even less room. The height is limited to what is left on that side.
 */
export function resolvePopoverPosition(input: PopoverPositionInput): PopoverPosition {
  return { ...resolveVertical(input), ...resolveHorizontal(input) };
}

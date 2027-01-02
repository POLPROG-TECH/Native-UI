import type { Rect } from '../../utils/measureView';

export const TOOLTIP_PLACEMENT = { top: 'top', bottom: 'bottom' } as const;

export type TooltipPlacement = (typeof TOOLTIP_PLACEMENT)[keyof typeof TOOLTIP_PLACEMENT];

export interface Size {
  width: number;
  height: number;
}

export interface TooltipPositionInput {
  placement: TooltipPlacement;
  trigger: Rect;
  bubble: Size;
  window: Size;
  offset: number;
  edgeInset: number;
  /** The part at both ends of the bubble that is too round for the arrow. */
  arrowInset: number;
}

export interface TooltipPosition {
  placement: TooltipPlacement;
  /** From the center of the trigger to the center of the bubble. */
  shiftX: number;
  /** From the center of the trigger to the arrow. */
  arrowShiftX: number;
}

function fitsAbove(input: TooltipPositionInput): boolean {
  return input.trigger.y - input.offset - input.bubble.height >= input.edgeInset;
}

function fitsBelow(input: TooltipPositionInput): boolean {
  const bottom = input.trigger.y + input.trigger.height + input.offset + input.bubble.height;

  return bottom <= input.window.height - input.edgeInset;
}

function resolvePlacement(input: TooltipPositionInput): TooltipPlacement {
  const above = fitsAbove(input);
  const below = fitsBelow(input);

  if (input.placement === TOOLTIP_PLACEMENT.top) {
    return above || !below ? TOOLTIP_PLACEMENT.top : TOOLTIP_PLACEMENT.bottom;
  }

  return below || !above ? TOOLTIP_PLACEMENT.bottom : TOOLTIP_PLACEMENT.top;
}

function resolveShift(input: TooltipPositionInput): number {
  const { trigger, bubble, window, edgeInset } = input;
  const centeredLeft = trigger.x + trigger.width / 2 - bubble.width / 2;
  const maxLeft = Math.max(window.width - edgeInset - bubble.width, edgeInset);
  const left = Math.min(Math.max(centeredLeft, edgeInset), maxLeft);

  return left - centeredLeft;
}

/** The arrow points at the trigger, but never leaves the straight part of the bubble. */
function resolveArrowShift({ bubble, arrowInset }: TooltipPositionInput, shiftX: number): number {
  const reach = Math.max(0, bubble.width / 2 - arrowInset);

  return shiftX - Math.min(Math.max(shiftX, -reach), reach);
}

export function resolveTooltipPosition(input: TooltipPositionInput): TooltipPosition {
  const shiftX = resolveShift(input);

  return {
    placement: resolvePlacement(input),
    shiftX,
    arrowShiftX: resolveArrowShift(input, shiftX),
  };
}

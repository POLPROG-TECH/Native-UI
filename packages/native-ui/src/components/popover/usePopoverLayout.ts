import type { RefObject } from 'react';
import {
  useWindowDimensions,
  type LayoutChangeEvent,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../theme';
import type { ViewRef } from '../../utils/measureView';
import { isRightToLeft } from '../../utils/rightToLeft';
import { fromLeft } from './fromLeft';
import { resolvePopoverPosition, type PopoverInset, type PopoverPosition } from './popoverPosition';
import { arrowReach, heightLimitOf } from './popoverStyles';
import { POPOVER_PLACEMENT, type PopoverAlign, type PopoverPlacement } from './types';
import type { MeasureAnchor } from './usePopoverAnchor';
import { useCardSize, usePopoverSurroundings } from './usePopoverMeasure';

export interface PopoverLayoutOptions {
  placement: PopoverPlacement;
  align: PopoverAlign;
  offset: number;
  measureAnchor: MeasureAnchor;
  /** Styles of the card. */
  style?: StyleProp<ViewStyle>;
}

export interface PopoverCardLayout {
  position: PopoverPosition | null;
  placeStyle: ViewStyle;
  cardWidth: number;
  /** The widest card the window has room for. */
  widthLimit: number;
  onCardLayout: (event: LayoutChangeEvent) => void;
  onContentLayout: (event: LayoutChangeEvent) => void;
}

export interface PopoverLayout extends PopoverCardLayout {
  frameRef: RefObject<ViewRef | null>;
  measure: () => void;
}

function useRoomInset(): PopoverInset {
  const { edgeInset } = useTheme().components.popover;
  const { top, bottom, left, right } = useSafeAreaInsets();

  return {
    top: top + edgeInset,
    bottom: bottom + edgeInset,
    side: Math.max(left, right) + edgeInset,
  };
}

function placedStyle(position: PopoverPosition, width: number, windowWidth: number): ViewStyle {
  const { placement, edgeDistance, maxHeight, originX } = position;
  const side = fromLeft({ left: position.left, width, containerWidth: windowWidth });

  return placement === POPOVER_PLACEMENT.bottom
    ? { ...side, top: edgeDistance, maxHeight, transformOrigin: `${originX}px top` }
    : { ...side, bottom: edgeDistance, maxHeight, transformOrigin: `${originX}px bottom` };
}

function usePlaceRules({ placement, align, offset, style }: PopoverLayoutOptions) {
  const theme = useTheme();

  return {
    placement,
    align,
    offset,
    inset: useRoomInset(),
    arrowInset: theme.components.popover.radius + arrowReach(theme),
    heightLimit: heightLimitOf(style),
    isRightToLeft: isRightToLeft(),
  };
}

export function usePopoverLayout(options: PopoverLayoutOptions): PopoverLayout {
  const { edgeWidth } = useTheme().components.popover;
  const rules = usePlaceRules(options);
  const { inset } = rules;
  const { width: windowWidth } = useWindowDimensions();
  const { frameRef, measure, surroundings } = usePopoverSurroundings(options.measureAnchor);
  const { card, ...cardHandlers } = useCardSize(edgeWidth);
  const position =
    card && surroundings ? resolvePopoverPosition({ ...rules, ...surroundings, card }) : null;
  const placeStyle: ViewStyle =
    position && card && surroundings
      ? placedStyle(position, card.width, surroundings.window.width)
      : { top: inset.top, start: inset.side };

  return {
    frameRef,
    measure,
    ...cardHandlers,
    cardWidth: card?.width ?? 0,
    position,
    placeStyle,
    widthLimit: Math.max(0, windowWidth - 2 * inset.side),
  };
}

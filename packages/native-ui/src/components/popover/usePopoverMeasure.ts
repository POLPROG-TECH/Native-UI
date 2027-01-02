import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';
import { useWindowDimensions, type LayoutChangeEvent } from 'react-native';
import { isSameRect, measureInWindow, type Rect, type ViewRef } from '../../utils/measureView';
import { getWebDocument } from '../../utils/webDocument';
import { useDialogOpen } from '../dialog/useDialogOpen';
import type { Size } from '../tooltip/tooltipPosition';
import type { MeasureAnchor } from './usePopoverAnchor';

const SCROLL = 'scroll';

export interface PopoverSurroundings {
  window: Size;
  /** In the coordinates of `window`. */
  anchor: Rect;
}

function isSame(a: PopoverSurroundings | null, b: PopoverSurroundings): boolean {
  return (
    a?.window.width === b.window.width &&
    a.window.height === b.window.height &&
    isSameRect(a.anchor, b.anchor)
  );
}

function surroundingsOf(frame: Rect, trigger: Rect): PopoverSurroundings {
  return {
    window: { width: frame.width, height: frame.height },
    anchor: { ...trigger, x: trigger.x - frame.x, y: trigger.y - frame.y },
  };
}

/** The page behind a dialog still scrolls in a browser, and the trigger goes with it. */
function useWebScroll(onScroll: () => void) {
  useEffect(() => {
    const target = getWebDocument();

    target?.addEventListener(SCROLL, onScroll, true);

    return () => target?.removeEventListener(SCROLL, onScroll, true);
  }, [onScroll]);
}

/** Measured when the popover opens and each time the window or the keyboard changes the room. */
export function usePopoverSurroundings(measureAnchor: MeasureAnchor): {
  frameRef: RefObject<ViewRef | null>;
  measure: () => void;
  surroundings: PopoverSurroundings | null;
} {
  const frameRef = useRef<ViewRef>(null);
  const isOpen = useDialogOpen();
  const { width, height } = useWindowDimensions();
  const [surroundings, setSurroundings] = useState<PopoverSurroundings | null>(null);
  const measure = useCallback(() => {
    if (!frameRef.current) {
      return;
    }

    measureInWindow(frameRef.current, (frame) =>
      measureAnchor((trigger) => {
        const next = surroundingsOf(frame, trigger);

        setSurroundings((current) => (isSame(current, next) ? current : next));
      }),
    );
  }, [measureAnchor]);

  useWebScroll(measure);
  useEffect(() => {
    if (isOpen) {
      measure();
    }
  }, [isOpen, width, height, measure]);

  return { frameRef, measure, surroundings };
}

/**
 * The height is the one of the content and not of the card: the limit of the
 * card would otherwise decide about the side that sets the limit.
 */
export function useCardSize(edgeWidth: number) {
  const [width, setWidth] = useState<number | null>(null);
  const [contentHeight, setContentHeight] = useState<number | null>(null);
  const onCardLayout = useCallback(
    ({ nativeEvent }: LayoutChangeEvent) => setWidth(nativeEvent.layout.width),
    [],
  );
  const onContentLayout = useCallback(
    ({ nativeEvent }: LayoutChangeEvent) => setContentHeight(nativeEvent.layout.height),
    [],
  );
  const card: Size | null =
    width === null || contentHeight === null
      ? null
      : { width, height: contentHeight + 2 * edgeWidth };

  return { card, onCardLayout, onContentLayout };
}

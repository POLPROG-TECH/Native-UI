import { useCallback, useEffect, useRef, useState } from 'react';
import type { LayoutChangeEvent } from 'react-native';
import { useSharedValue, type SharedValue } from 'react-native-reanimated';
import { useMoveTo } from '../../hooks/useTransition';
import { MOTION_KIND } from '../../tokens/motion';
import { isSameRect, type Rect } from '../../utils/measureView';

export type ItemBoxes = ReadonlyMap<string, Rect>;

export interface SlidingSpan {
  boxes: ItemBoxes;
  /** Where the selected item is; `undefined` until it is measured and when the row has no such item. */
  box: Rect | undefined;
  left: SharedValue<number>;
  right: SharedValue<number>;
  onItemLayout: (value: string, event: LayoutChangeEvent) => void;
}

export interface RowChoice {
  selected: string;
  /** Of the items there are now. */
  values: ReadonlyArray<string>;
}

export interface SlideOptions {
  slideDurationMs: number;
  slideStretch: number;
}

function useItemBoxes() {
  const [boxes, setBoxes] = useState<ItemBoxes>(new Map());
  const onItemLayout = useCallback((value: string, { nativeEvent }: LayoutChangeEvent) => {
    const { x, y, width, height } = nativeEvent.layout;
    const box = { x, y, width, height };

    setBoxes((known) =>
      isSameRect(known.get(value), box) ? known : new Map(known).set(value, box),
    );
  }, []);

  return { boxes, onItemLayout };
}

/**
 * The two edges of the mark move by themselves. The one in front arrives first,
 * so the mark stretches towards the new choice and then pulls itself together.
 */
function useEdges({ slideDurationMs, slideStretch }: SlideOptions) {
  const moveTo = useMoveTo();
  const left = useSharedValue(0);
  const right = useSharedValue(0);
  const slide = useCallback(
    (box: Rect) => {
      const goesRight = box.x > left.get();
      const front = { durationMs: slideDurationMs * (1 - slideStretch), spring: MOTION_KIND.slide };
      const back = { durationMs: slideDurationMs, spring: MOTION_KIND.slide };

      left.set(moveTo(box.x, goesRight ? back : front));
      right.set(moveTo(box.x + box.width, goesRight ? front : back));
    },
    [left, right, moveTo, slideDurationMs, slideStretch],
  );
  const place = useCallback(
    (box: Rect) => {
      left.set(box.x);
      right.set(box.x + box.width);
    },
    [left, right],
  );

  return { left, right, slide, place };
}

/**
 * Follows the selected item of a row. Only a new selection slides: when the row
 * itself changes its size, the mark has to stay glued to its item.
 */
export function useSlidingSpan(
  { selected, values }: RowChoice,
  options: SlideOptions,
): SlidingSpan {
  const { boxes, onItemLayout } = useItemBoxes();
  const { left, right, slide, place } = useEdges(options);
  const shown = useRef<string | null>(null);
  const box = values.includes(selected) ? boxes.get(selected) : undefined;

  useEffect(() => {
    if (!box) {
      return;
    }

    const isNewSelection = shown.current !== null && shown.current !== selected;
    const show = isNewSelection ? slide : place;

    shown.current = selected;
    show(box);
  }, [box, selected, slide, place]);

  return { boxes, box, left, right, onItemLayout };
}

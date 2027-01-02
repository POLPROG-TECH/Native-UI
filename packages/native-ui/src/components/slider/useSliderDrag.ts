import { useCallback } from 'react';
import { useSharedValue } from 'react-native-reanimated';
import { DRAG_AXIS, type DragPlan, type Tell } from '../../gestures/types';
import { useMoveTo } from '../../hooks/useTransition';
import { useTheme } from '../../theme';
import { MOTION_KIND } from '../../tokens/motion';
import { isRightToLeft } from '../../utils/rightToLeft';
import { rubberBand } from '../../utils/rubberBand';
import { fractionOf, valueAtFraction, type SliderRange } from './sliderMath';
import { SLIDER_EVENT, type SliderMessage } from './sliderMessages';
import { fractionAt, overdragAt, type TrackSpace } from './trackSpace';
import type { SliderPlace } from './useSliderPlace';

export interface SliderDragOptions {
  value: number;
  range: SliderRange;
  disabled: boolean;
  onMessage: (message: SliderMessage) => void;
}

/** @returns A worklet: where the track is now, for a finger that touches it. */
function useTrackSpace({ width }: SliderPlace): () => TrackSpace {
  const { thumbSize } = useTheme().components.slider;
  const isMirrored = isRightToLeft();

  return useCallback(() => {
    'worklet';

    return { width: width.get(), thumbSize, isMirrored };
  }, [isMirrored, thumbSize, width]);
}

function useThumbGuide(
  { place, overdrag }: SliderPlace,
  range: SliderRange,
  space: () => TrackSpace,
) {
  const { moveDurationMs, overdragLimit } = useTheme().components.slider;
  const moveTo = useMoveTo();
  const isContinuous = range.step <= 0;

  return useCallback(
    (x: number) => {
      'worklet';

      const fraction = fractionAt(x, space());
      const value = valueAtFraction(fraction, range);
      const step = { durationMs: moveDurationMs, spring: MOTION_KIND.touch };

      overdrag.set(rubberBand(overdragAt(x, space()), overdragLimit));
      place.set(isContinuous ? fraction : moveTo(fractionOf(value, range), step));

      return value;
    },
    [isContinuous, moveDurationMs, moveTo, overdrag, overdragLimit, place, range, space],
  );
}

function useHold({ held, overdrag }: SliderPlace) {
  const { holdDurationMs, moveDurationMs } = useTheme().components.slider;
  const moveTo = useMoveTo();

  return (isHeld: boolean) => {
    'worklet';

    held.set(moveTo(isHeld ? 1 : 0, { durationMs: holdDurationMs, spring: MOTION_KIND.touch }));

    if (!isHeld && overdrag.get() !== 0) {
      overdrag.set(moveTo(0, { durationMs: moveDurationMs * 2, spring: MOTION_KIND.pop }));
    }
  };
}

/**
 * The thumb goes with the finger by itself and React hears about new values only,
 * so a busy app never holds the thumb back.
 */
function useValueReport(value: number) {
  const reported = useSharedValue(value);
  const isDragging = useSharedValue(false);
  const begin = () => {
    'worklet';

    reported.set(value);
    isDragging.set(false);
  };

  const report = (next: number, tell: Tell<SliderMessage>) => {
    'worklet';

    isDragging.set(true);

    if (next !== reported.get()) {
      reported.set(next);
      tell({ event: SLIDER_EVENT.changed, value: next });
    }
  };

  const complete = (tell: Tell<SliderMessage>) => {
    'worklet';

    if (isDragging.get()) {
      tell({ event: SLIDER_EVENT.completed, value: reported.get() });
    }

    tell({ event: SLIDER_EVENT.released });
  };

  return { begin, report, complete };
}

function useSliderGrip(sliderPlace: SliderPlace, value: number) {
  const hold = useHold(sliderPlace);
  const { begin, report, complete } = useValueReport(value);
  const take = (tell: Tell<SliderMessage>) => {
    'worklet';

    begin();
    hold(true);
    tell({ event: SLIDER_EVENT.held });
  };

  const letGo = (tell: Tell<SliderMessage>) => {
    'worklet';

    hold(false);
    complete(tell);
  };

  return { take, report, letGo };
}

type SliderHandlers = Pick<
  DragPlan<SliderMessage>,
  'onTouch' | 'onMove' | 'onRelease' | 'onCancel' | 'onTap'
>;

function useSliderHandlers(
  sliderPlace: SliderPlace,
  { value, range, onMessage }: SliderDragOptions,
): SliderHandlers {
  const space = useTrackSpace(sliderPlace);
  const guide = useThumbGuide(sliderPlace, range, space);
  const { take, report, letGo } = useSliderGrip(sliderPlace, value);

  return {
    onTouch: take,
    onMove: ({ x }, tell) => {
      'worklet';

      report(guide(x), tell);
    },
    onRelease: ({ x }, tell) => {
      'worklet';

      report(guide(x), tell);
      letGo(tell);
    },
    onCancel: letGo,
    /* Moves nothing by itself: the thumb follows the value, which the app may keep. */
    onTap: ({ x }) => {
      const next = valueAtFraction(fractionAt(x, space()), range);

      report(next, onMessage);
      onMessage({ event: SLIDER_EVENT.completed, value: next });
    },
  };
}

/**
 * A touch changes nothing until the finger moves sideways or lifts, so a vertical
 * swipe scrolls the page without changing the value.
 */
export function useSliderDrag(
  sliderPlace: SliderPlace,
  options: SliderDragOptions,
): DragPlan<SliderMessage> {
  return {
    ...useSliderHandlers(sliderPlace, options),
    axis: DRAG_AXIS.horizontal,
    claimsTouch: true,
    slop: 0,
    isEnabled: !options.disabled,
    onMessage: options.onMessage,
  };
}

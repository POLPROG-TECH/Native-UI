import {
  SLIDER_DIRECTION,
  nudgeValue,
  snapToStep,
  type NudgeContext,
  type SliderDirection,
} from './sliderMath';

const SLIDER_KEY = {
  right: 'ArrowRight',
  left: 'ArrowLeft',
  up: 'ArrowUp',
  down: 'ArrowDown',
  home: 'Home',
  end: 'End',
} as const;

function keyDirection(key: string, isRTL: boolean): SliderDirection | null {
  const forward = isRTL ? SLIDER_KEY.left : SLIDER_KEY.right;
  const backward = isRTL ? SLIDER_KEY.right : SLIDER_KEY.left;

  if (key === forward || key === SLIDER_KEY.up) {
    return SLIDER_DIRECTION.up;
  }

  if (key === backward || key === SLIDER_KEY.down) {
    return SLIDER_DIRECTION.down;
  }

  return null;
}

export interface SliderKeyContext extends NudgeContext {
  isRTL: boolean;
}

export function valueForKey(key: string, context: SliderKeyContext): number | null {
  const { range, isRTL } = context;

  if (key === SLIDER_KEY.home) {
    return range.min;
  }

  if (key === SLIDER_KEY.end) {
    return snapToStep(range.max, range);
  }

  const direction = keyDirection(key, isRTL);

  return direction === null ? null : nudgeValue(direction, context);
}

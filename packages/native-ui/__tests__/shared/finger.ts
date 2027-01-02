import { act } from '@testing-library/react';
import type { PanResponderGestureState } from 'react-native';
import { ResponderDrag } from '../../src/gestures/ResponderDrag';
import type { DragPlan } from '../../src/gestures/types';
import { captureResponder, type GestureCallbackName } from './panResponder';

type Movement = Partial<Pick<PanResponderGestureState, 'dx' | 'dy' | 'vx' | 'vy'>>;

export interface Finger {
  /** @param x Points from the left edge of the area. */
  touch: (x?: number) => void;
  /** The whole way since the touch, not only since the last move. */
  move: (way: Movement) => void;
  release: (way?: Movement) => void;
  /** Another view or the system takes the touch away. */
  lose: () => void;
  tap: (x?: number) => void;
}

/** A finger on the area of the plan of the newest render, for areas that claim their touch. */
export function fingerOn<Message>(readPlan: () => DragPlan<Message>): Finger {
  const { fire } = captureResponder();
  const drag = new ResponderDrag(readPlan());
  const play = (name: GestureCallbackName, way: Movement = {}, x = 0) =>
    act(() => {
      drag.configure(readPlan());
      fire(name, way, { locationX: x });
    });

  return {
    touch: (x) => play('onPanResponderGrant', {}, x),
    move: (way) => play('onPanResponderMove', way),
    release: (way) => play('onPanResponderRelease', way),
    lose: () => play('onPanResponderTerminate'),
    tap: (x) => {
      play('onPanResponderGrant', {}, x);
      play('onPanResponderRelease');
    },
  };
}

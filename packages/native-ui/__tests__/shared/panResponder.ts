import {
  PanResponder,
  type NativeTouchEvent,
  type PanResponderCallbacks,
  type PanResponderGestureState,
} from 'react-native';
import { defined } from './defined';
import { createGestureEvent, createGestureState } from './gestures';

export type GestureCallbackName =
  | 'onStartShouldSetPanResponder'
  | 'onMoveShouldSetPanResponder'
  | 'onPanResponderGrant'
  | 'onPanResponderMove'
  | 'onPanResponderTerminationRequest'
  | 'onPanResponderRelease'
  | 'onPanResponderTerminate';

export type TouchPlace = Pick<NativeTouchEvent, 'locationX' | 'pageX'>;

export interface CapturedResponder {
  create: jest.SpyInstance;
  /** Calls the handler of the newest responder and returns its answer. */
  fire: (
    name: GestureCallbackName,
    gesture?: Partial<PanResponderGestureState>,
    touch?: Partial<TouchPlace>,
  ) => unknown;
}

/** Call it before the code under test creates its responder. */
export function captureResponder(): CapturedResponder {
  const create = jest.spyOn(PanResponder, 'create');
  const newest = (): PanResponderCallbacks =>
    defined(create.mock.lastCall, 'a created PanResponder')[0];

  return {
    create,
    fire: (name, gesture = {}, touch = {}) => {
      const event = createGestureEvent();
      const placed = { ...event, nativeEvent: { ...event.nativeEvent, ...touch } };

      return defined(newest()[name], name)(placed, createGestureState(gesture));
    },
  };
}

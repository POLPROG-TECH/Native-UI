import type { GestureResponderEvent, PanResponderGestureState } from 'react-native';

export function createGestureState(
  overrides: Partial<PanResponderGestureState> = {},
): PanResponderGestureState {
  return {
    stateID: 1,
    moveX: 0,
    moveY: 0,
    x0: 0,
    y0: 0,
    dx: 0,
    dy: 0,
    vx: 0,
    vy: 0,
    numberActiveTouches: 1,
    ...overrides,
  };
}

const RESTING_TOUCH = {
  touchActive: true,
  startPageX: 0,
  startPageY: 0,
  startTimeStamp: 0,
  currentPageX: 0,
  currentPageY: 0,
  currentTimeStamp: 0,
  previousPageX: 0,
  previousPageY: 0,
  previousTimeStamp: 0,
};

export function createGestureEvent(): GestureResponderEvent {
  const touch = {
    changedTouches: [],
    identifier: 1,
    locationX: 0,
    locationY: 0,
    pageX: 0,
    pageY: 0,
    target: undefined,
    timestamp: 0,
    touches: [],
  };

  return {
    bubbles: false,
    cancelable: false,
    currentTarget: 0,
    defaultPrevented: false,
    dispatchConfig: { registrationName: 'onResponderMove' },
    eventPhase: 0,
    preventDefault: () => {},
    isDefaultPrevented: () => false,
    stopPropagation: () => {},
    isPropagationStopped: () => false,
    isTrusted: true,
    nativeEvent: touch,
    persist: () => {},
    target: undefined,
    timeStamp: 0,
    type: 'touch',
    touchHistory: {
      indexOfSingleActiveTouch: 0,
      mostRecentTimeStamp: 0,
      numberActiveTouches: 1,
      touchBank: [RESTING_TOUCH],
    },
  };
}

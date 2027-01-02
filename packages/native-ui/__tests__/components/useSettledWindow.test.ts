import { act, renderHook } from '@testing-library/react';
import { Dimensions, Platform, type LayoutChangeEvent } from 'react-native';
import { useSettledWindow } from '../../src/components/dialog/useSettledWindow';

const LONGEST_WAIT_MS = 100;
const SYSTEM_BARS = 78;

function layoutOf(height: number): LayoutChangeEvent {
  return { nativeEvent: { layout: { x: 0, y: 0, width: 0, height } } } as LayoutChangeEvent;
}

describe('useSettledWindow', () => {
  const screenHeight = Dimensions.get('window').height;

  beforeEach(() => {
    jest.useFakeTimers();
    Platform.OS = 'android';
  });

  afterEach(() => {
    jest.useRealTimers();
    Platform.OS = 'ios';
  });

  describe('GIVEN a dialog on Android', () => {
    describe('WHEN its first layout leaves out the system bars', () => {
      it('THEN it is ready only after the layout of the real window', () => {
        const { result } = renderHook(() => useSettledWindow());

        act(() => result.current.handleLayout(layoutOf(screenHeight - SYSTEM_BARS)));

        expect(result.current.isReady).toBe(false);

        act(() => result.current.handleLayout(layoutOf(screenHeight)));

        expect(result.current.isReady).toBe(true);
      });
    });

    describe('WHEN its window never gets as high as the app', () => {
      it('THEN it stops waiting', () => {
        const { result } = renderHook(() => useSettledWindow());

        act(() => result.current.handleLayout(layoutOf(screenHeight - SYSTEM_BARS)));
        act(() => jest.advanceTimersByTime(LONGEST_WAIT_MS));

        expect(result.current.isReady).toBe(true);
      });
    });
  });

  describe('GIVEN a dialog on iOS', () => {
    describe('WHEN it opens', () => {
      it('THEN it is ready from the start', () => {
        Platform.OS = 'ios';

        const { result } = renderHook(() => useSettledWindow());

        expect(result.current.isReady).toBe(true);
      });
    });
  });
});

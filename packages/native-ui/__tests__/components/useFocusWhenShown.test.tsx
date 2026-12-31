import { act, renderHook } from '@testing-library/react';
import { Platform } from 'react-native';
import { useFocusWhenShown } from '../../src/components/inputPrompt/useFocusWhenShown';

const LONGER_THAN_ANY_DELAY_MS = 1000;

function showWindow() {
  const field = { focus: jest.fn(), blur: jest.fn() };
  const { result } = renderHook(() => useFocusWhenShown());

  Object.assign(result.current.inputRef, { current: field });
  act(() => {
    result.current.handleShow();
    jest.advanceTimersByTime(LONGER_THAN_ANY_DELAY_MS);
  });

  return field;
}

describe('useFocusWhenShown', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
  });

  describe('GIVEN a prompt on Android', () => {
    describe('WHEN its window is shown', () => {
      it('THEN the field is focused once, after it lost the focus', () => {
        jest.replaceProperty(Platform, 'OS', 'android');

        const { focus, blur } = showWindow();

        expect(blur).toHaveBeenCalledTimes(1);
        expect(focus).toHaveBeenCalledTimes(1);
      });
    });
  });

  describe('GIVEN a prompt in a browser, where the field has the focus from the start', () => {
    describe('WHEN its window is shown', () => {
      it('THEN the focus is not taken away', () => {
        jest.replaceProperty(Platform, 'OS', 'web');

        const { focus, blur } = showWindow();

        expect(blur).not.toHaveBeenCalled();
        expect(focus).not.toHaveBeenCalled();
      });
    });
  });
});

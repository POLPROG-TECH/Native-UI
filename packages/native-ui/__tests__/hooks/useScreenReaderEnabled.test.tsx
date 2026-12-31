import { AccessibilityInfo } from 'react-native';
import { act, renderHook } from '@testing-library/react';
import { useScreenReaderEnabled } from '../../src/hooks/useScreenReaderEnabled';

type Listener = (enabled: boolean) => void;

function controlScreenReader() {
  const remove = jest.fn();
  const listeners: Listener[] = [];
  let answer: Listener = () => {};

  let refuse: () => void = () => {};

  jest.spyOn(AccessibilityInfo, 'isScreenReaderEnabled').mockReturnValue(
    new Promise((resolve, reject) => {
      answer = resolve;
      refuse = () => reject(new Error('Not supported here'));
    }),
  );
  jest.spyOn(AccessibilityInfo, 'addEventListener').mockImplementation(((
    _event: string,
    listener: Listener,
  ) => {
    listeners.push(listener);

    return { remove };
  }) as typeof AccessibilityInfo.addEventListener);

  return {
    remove,
    answer: (enabled: boolean) => act(async () => answer(enabled)),
    refuse: () => act(async () => refuse()),
    change: (enabled: boolean) =>
      act(async () => listeners.forEach((listener) => listener(enabled))),
  };
}

describe('useScreenReaderEnabled', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('GIVEN a screen reader that is running', () => {
    describe('WHEN the system answers and the user later turns it off', () => {
      it('THEN the value follows both', async () => {
        const system = controlScreenReader();
        const { result } = renderHook(() => useScreenReaderEnabled());

        expect(result.current).toBe(false);

        await system.answer(true);
        expect(result.current).toBe(true);

        await system.change(false);
        expect(result.current).toBe(false);
      });
    });
  });

  describe('GIVEN a platform that cannot answer', () => {
    describe('WHEN the query fails', () => {
      it('THEN the value stays false', async () => {
        const system = controlScreenReader();
        const { result } = renderHook(() => useScreenReaderEnabled());

        await system.refuse();

        expect(result.current).toBe(false);
      });
    });
  });

  describe('GIVEN a mounted component', () => {
    describe('WHEN it unmounts', () => {
      it('THEN the subscription is removed once', () => {
        const system = controlScreenReader();
        const { unmount } = renderHook(() => useScreenReaderEnabled());

        unmount();

        expect(system.remove).toHaveBeenCalledTimes(1);
      });
    });
  });
});

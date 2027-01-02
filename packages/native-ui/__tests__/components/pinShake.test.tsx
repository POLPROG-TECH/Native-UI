import type { ReactNode } from 'react';
import { useSharedValue, withTiming } from 'react-native-reanimated';
import { useShake } from '../../src/components/pinInput/useShake';
import { NativeUIProvider } from '../../src/theme';
import { animatedStyleMock, captureTheme, renderHook } from '../test-utils';

const FRAMES = 60;
const withTimingMock = jest.mocked(withTiming);

/** Where the row is in each frame of the shake. */
function shakeRow(): number[] {
  const [latest] = jest.mocked(useSharedValue).mock.results.slice(-1);
  const progress = latest?.value;
  const updater = animatedStyleMock().mock.lastCall?.[0];

  return Array.from({ length: FRAMES + 1 }, (_, frame) => {
    progress.set(frame / FRAMES);

    const [move] = Object(updater?.()).transform;

    return move.translateX;
  });
}

/** The furthest point of every swing. */
function swingsOf(offsets: number[]): number[] {
  return offsets.filter((offset, frame) => {
    const before = offsets[frame - 1] ?? 0;
    const after = offsets[frame + 1] ?? 0;

    return Math.abs(offset) > Math.abs(before) && Math.abs(offset) >= Math.abs(after);
  });
}

function renderShake(isWrong: boolean, reduceAnimations = false) {
  const wrapper = ({ children }: { children: ReactNode }) => (
    <NativeUIProvider config={{ colorMode: 'light', reduceAnimations }}>
      {children}
    </NativeUIProvider>
  );

  return renderHook((props) => useShake(props.isWrong), { wrapper, initialProps: { isWrong } });
}

describe('useShake', () => {
  beforeEach(() => {
    withTimingMock.mockClear();
  });

  describe('GIVEN a code that is still fine', () => {
    describe('WHEN it turns out to be wrong', () => {
      it('THEN the row shakes both ways, weaker each time, and ends where it was', () => {
        const { shakeDistance, shakeDurationMs } = captureTheme().components.pinInput;
        const { rerender } = renderShake(false);

        rerender({ isWrong: true });

        expect(withTimingMock).toHaveBeenCalledWith(
          1,
          expect.objectContaining({ duration: shakeDurationMs }),
        );

        const swings = swingsOf(shakeRow());
        const [first = 0, second = 0, third = 0] = swings;

        expect(swings).toHaveLength(6);
        expect(first).toBeLessThan(0);
        expect(first).toBeGreaterThanOrEqual(-shakeDistance);
        expect(second).toBeGreaterThan(0);
        expect(second).toBeLessThan(-first);
        expect(-third).toBeLessThan(second);
        expect(shakeRow()[FRAMES]).toBeCloseTo(0);
      });
    });

    describe('WHEN it renders again', () => {
      it('THEN nothing shakes', () => {
        const { rerender } = renderShake(false);

        rerender({ isWrong: false });

        expect(withTimingMock).not.toHaveBeenCalled();
      });
    });
  });

  describe('GIVEN a code that was already wrong when the screen opened', () => {
    describe('WHEN it mounts and renders again', () => {
      it('THEN nothing shakes', () => {
        const { rerender } = renderShake(true);

        rerender({ isWrong: true });

        expect(withTimingMock).not.toHaveBeenCalled();
      });
    });
  });

  describe('GIVEN a user who asked for less motion', () => {
    describe('WHEN the code turns out to be wrong', () => {
      it('THEN only the color tells it', () => {
        const { rerender } = renderShake(false, true);

        rerender({ isWrong: true });

        expect(withTimingMock).not.toHaveBeenCalled();
      });
    });
  });
});

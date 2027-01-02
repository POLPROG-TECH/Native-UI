import type { ReactNode } from 'react';
import type { ViewStyle } from 'react-native';
import { useSharedValue, withTiming } from 'react-native-reanimated';
import type { ToastPlacement } from '../../src/components/toast/stackLayout';
import { OUTWARD, type Outward } from '../../src/components/toast/useToastDrag';
import { useToastMotion } from '../../src/components/toast/useToastMotion';
import { NativeUIProvider } from '../../src/theme';
import { animatedStyleMock, captureTheme, evaluateAnimatedStyles, renderHook } from '../test-utils';

const FRONT: ToastPlacement = {
  offset: 0,
  scale: 1,
  height: 48,
  isVisible: true,
  isReadable: true,
};
const BEHIND: ToastPlacement = { ...FRONT, offset: 14, scale: 0.95, isReadable: false };

interface Pose {
  placement: ToastPlacement;
  isLeaving?: boolean;
  outward?: Outward;
  dragged?: number;
}

function renderMotion(first: Pose) {
  const wrapper = ({ children }: { children: ReactNode }) => (
    <NativeUIProvider config={{ colorMode: 'light' }}>{children}</NativeUIProvider>
  );
  const hook = renderHook(
    ({ placement, isLeaving = false, outward = OUTWARD.down, dragged = 0 }: Pose) => {
      const dragOffset = useSharedValue(dragged);

      return useToastMotion({ placement, isLeaving, outward, dragOffset });
    },
    { wrapper, initialProps: first },
  );
  const showAs = (pose: Pose) => {
    hook.rerender(pose);
    /* The mock evaluates a style during the render, before the effects move its values. */
    hook.rerender(pose);
  };

  const styles = () => ({
    card: hook.result.current.cardStyle as ViewStyle,
    content: hook.result.current.contentStyle as ViewStyle,
  });

  showAs(first);

  return { showAs, styles };
}

describe('useToastMotion', () => {
  beforeEach(evaluateAnimatedStyles);

  afterEach(() => {
    animatedStyleMock().mockImplementation(() => ({}));
  });

  describe('GIVEN the newest toast at the bottom', () => {
    describe('WHEN it has arrived', () => {
      it('THEN it lies in its place, whole', () => {
        const { styles } = renderMotion({ placement: FRONT });

        expect(styles().card).toEqual({
          opacity: 1,
          height: 48,
          transform: [{ translateY: 0 }, { translateY: '0%' }, { scale: 1 }],
        });
        expect(styles().content).toEqual({ opacity: 1, position: 'absolute' });
      });
    });

    describe('WHEN a newer one pushes it back', () => {
      it('THEN it moves away from the edge, shrinks and hides its text', () => {
        const { showAs, styles } = renderMotion({ placement: FRONT });

        showAs({ placement: BEHIND });

        expect(styles().card.transform).toEqual([
          { translateY: -14 },
          { translateY: '0%' },
          { scale: 0.95 },
        ]);
        expect(styles().content).toMatchObject({ opacity: 0 });
      });
    });

    describe('WHEN it leaves', () => {
      it('THEN it slides out over the edge by its own height, faster than it came', () => {
        const { exitDurationMs, enterDurationMs } = captureTheme().components.toast;
        const { showAs, styles } = renderMotion({ placement: FRONT });

        showAs({ placement: FRONT, isLeaving: true });

        expect(styles().card).toMatchObject({
          opacity: 0,
          transform: [{ translateY: 0 }, { translateY: '100%' }, { scale: 1 }],
        });
        expect(withTiming).toHaveBeenLastCalledWith(
          0,
          expect.objectContaining({ duration: exitDurationMs }),
        );
        expect(exitDurationMs).toBeLessThan(enterDurationMs);
      });
    });
  });

  describe('GIVEN a toast that leaves from the middle of the stack', () => {
    describe('WHEN the others already take its place', () => {
      it('THEN it leaves from where it was', () => {
        const { showAs, styles } = renderMotion({ placement: BEHIND });

        showAs({ placement: FRONT, isLeaving: true });

        expect(styles().card.transform).toContainEqual({ translateY: -14 });
      });

      it('THEN it slips behind the one in front instead of showing below it', () => {
        const { showAs, styles } = renderMotion({ placement: BEHIND });

        showAs({ placement: FRONT, isLeaving: true });

        const [, wayOut] = styles().card.transform as { translateY: string }[];

        expect((Number.parseFloat(wayOut?.translateY ?? '') / 100) * BEHIND.height).toBeLessThan(
          BEHIND.offset,
        );
      });
    });
  });

  describe('GIVEN a toast at the top', () => {
    describe('WHEN it leaves', () => {
      it('THEN it slides out over the top edge', () => {
        const { showAs, styles } = renderMotion({ placement: FRONT, outward: OUTWARD.up });

        showAs({ placement: FRONT, outward: OUTWARD.up, isLeaving: true });

        expect(styles().card.transform).toContainEqual({ translateY: '-100%' });
      });
    });
  });

  describe('GIVEN a toast that is not measured yet', () => {
    describe('WHEN it is drawn', () => {
      it('THEN it is as high as its content, which lies in the flow', () => {
        const { styles } = renderMotion({ placement: { ...FRONT, height: 0 } });

        expect(styles().card.height).toBe('auto');
        expect(styles().content.position).toBe('relative');
      });
    });
  });
});

import { useSharedValue } from 'react-native-reanimated';
import { SystemIcon } from '../../src/primitives/SystemIcon';
import { DrawnCheck } from '../../src/primitives/systemIcon/DrawnCheck';
import { animatedStyleMock, evaluateAnimatedStyles, renderWithTheme, screen } from '../test-utils';

const SIZE = 20;

function Check({ progress }: { progress: number }) {
  return (
    <DrawnCheck progress={useSharedValue(progress)} size={SIZE} color="#112233" testID="drawn" />
  );
}

function strokesOf(testID: string): HTMLElement[] {
  return Array.from(screen.getByTestId(testID).children).filter(
    (stroke): stroke is HTMLElement => stroke instanceof HTMLElement,
  );
}

function drawnTo(progress: number) {
  renderWithTheme(<Check progress={progress} />);

  return strokesOf('drawn').map(({ style }) => ({
    width: Number.parseFloat(style.width),
    isVisible: style.opacity !== '0',
  }));
}

describe('DrawnCheck', () => {
  beforeEach(evaluateAnimatedStyles);

  afterEach(() => {
    animatedStyleMock().mockImplementation(() => ({}));
  });

  describe('GIVEN a check mark that is not drawn yet', () => {
    describe('WHEN it is looked at', () => {
      it('THEN no dot of the pen shows', () => {
        expect(drawnTo(0).map(({ isVisible }) => isVisible)).toEqual([false, false]);
      });
    });
  });

  describe('GIVEN a check mark on its way', () => {
    describe('WHEN the pen has passed the corner', () => {
      it('THEN the short stroke is finished and the long one has begun', () => {
        const [shortHalf, longHalf] = drawnTo(0.5);

        expect(shortHalf?.isVisible).toBe(true);
        expect(longHalf?.isVisible).toBe(true);
        expect(longHalf?.width).toBeLessThan(SIZE / 2);
      });
    });
  });

  describe('GIVEN a finished check mark', () => {
    describe('WHEN it is compared to the icon', () => {
      it('THEN they are the same, so nothing jumps when one replaces the other', () => {
        renderWithTheme(
          <>
            <Check progress={1} />
            <SystemIcon name="check" size={SIZE} color="#112233" testID="icon" />
          </>,
        );
        const shapesOf = (strokes: HTMLElement[]) =>
          strokes.map(({ style }) => [style.left, style.top, style.width, style.transform]);
        const icon = Array.from(
          screen.getByTestId('icon').querySelectorAll<HTMLElement>('[style*="rotate"]'),
        );

        expect(icon).toHaveLength(2);
        expect(shapesOf(strokesOf('drawn'))).toEqual(shapesOf(icon));
      });
    });
  });
});

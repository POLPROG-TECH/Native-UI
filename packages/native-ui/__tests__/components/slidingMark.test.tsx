import type { ReactNode } from 'react';
import type { LayoutChangeEvent } from 'react-native';
import { withSpring } from 'react-native-reanimated';
import { SlidingMark } from '../../src/components/selection/SlidingMark';
import { useSlidingSpan } from '../../src/components/selection/useSlidingSpan';
import { NativeUIProvider } from '../../src/theme';
import { springOf } from '../../src/tokens/motion';
import { createLayoutEvent } from '../shared/events';
import {
  act,
  animatedStyleMock,
  evaluateAnimatedStyles,
  renderHook,
  renderWithTheme,
  screen,
} from '../test-utils';

const VALUES = ['day', 'week'];
const SLIDE = { slideDurationMs: 200, slideStretch: 0.25 };
const withSpringMock = jest.mocked(withSpring);

function layoutAt(x: number, width: number): LayoutChangeEvent {
  const event = createLayoutEvent(width, 32);

  return { ...event, nativeEvent: { layout: { ...event.nativeEvent.layout, x, y: 4 } } };
}

/** Where each edge goes and for how long. */
function slides() {
  const durations = [SLIDE.slideDurationMs, SLIDE.slideDurationMs * (1 - SLIDE.slideStretch)];

  return withSpringMock.mock.calls.map(([target, spring]) => [
    target,
    durations.find((ms) => springOf(ms, 0).stiffness === spring?.stiffness),
  ]);
}

function renderSpan() {
  const wrapper = ({ children }: { children: ReactNode }) => (
    <NativeUIProvider config={{ colorMode: 'light' }}>{children}</NativeUIProvider>
  );
  const initialProps = { selected: 'day', values: VALUES };
  const hook = renderHook((choice) => useSlidingSpan(choice, SLIDE), { wrapper, initialProps });
  const measure = (value: string, x: number, width: number) =>
    act(() => hook.result.current.onItemLayout(value, layoutAt(x, width)));
  const edges = () => [hook.result.current.left.get(), hook.result.current.right.get()];

  return { ...hook, measure, edges };
}

describe('useSlidingSpan', () => {
  beforeEach(() => {
    withSpringMock.mockClear();
  });

  describe('GIVEN a row that is not measured yet', () => {
    describe('WHEN the selected item reports its place', () => {
      it('THEN the mark is there at once', () => {
        const { result, measure, edges } = renderSpan();

        expect(result.current.box).toBeUndefined();

        measure('day', 3, 100);

        expect(edges()).toEqual([3, 103]);
        expect(withSpringMock).not.toHaveBeenCalled();
      });
    });
  });

  describe('GIVEN a measured row', () => {
    describe('WHEN another item is selected', () => {
      it('THEN the mark slides there, its front edge first', () => {
        const { rerender, measure, edges } = renderSpan();
        measure('day', 3, 100);
        measure('week', 103, 140);

        rerender({ selected: 'week', values: VALUES });

        expect(edges()).toEqual([103, 243]);
        expect(slides()).toEqual([
          [103, SLIDE.slideDurationMs],
          [243, SLIDE.slideDurationMs * (1 - SLIDE.slideStretch)],
        ]);
      });

      it('THEN the other edge is in front on the way back', () => {
        const { rerender, measure } = renderSpan();
        measure('day', 3, 100);
        measure('week', 103, 140);
        rerender({ selected: 'week', values: VALUES });
        withSpringMock.mockClear();

        rerender({ selected: 'day', values: VALUES });

        expect(slides()).toEqual([
          [3, SLIDE.slideDurationMs * (1 - SLIDE.slideStretch)],
          [103, SLIDE.slideDurationMs],
        ]);
      });
    });

    describe('WHEN the row changes its size', () => {
      it('THEN the mark stays glued to its item instead of sliding after it', () => {
        const { measure, edges } = renderSpan();
        measure('day', 3, 100);

        measure('day', 3, 180);

        expect(edges()).toEqual([3, 183]);
        expect(withSpringMock).not.toHaveBeenCalled();
      });
    });

    describe('WHEN the selected item is not in the row any more', () => {
      it('THEN no other item gets its mark', () => {
        const { result, rerender, measure } = renderSpan();
        measure('day', 3, 100);

        rerender({ selected: 'day', values: ['week', 'month'] });

        expect(result.current.box).toBeUndefined();
      });
    });

    describe('WHEN an item reports the place it already has', () => {
      it('THEN nothing renders again', () => {
        const { result, measure } = renderSpan();
        measure('day', 3, 100);
        const before = result.current.box;

        measure('day', 3, 100);

        expect(result.current.box).toBe(before);
      });
    });
  });
});

describe('SlidingMark', () => {
  function Row({ fillsItem }: { fillsItem: boolean }) {
    const span = useSlidingSpan({ selected: 'day', values: VALUES }, SLIDE);

    return (
      <>
        <button onClick={() => span.onItemLayout('day', layoutAt(3, 100))}>measure</button>
        <div data-testid="row">
          <SlidingMark span={span} style={{ height: 2 }} fillsItem={fillsItem} />
        </div>
      </>
    );
  }

  beforeEach(evaluateAnimatedStyles);

  afterEach(() => {
    animatedStyleMock().mockImplementation(() => ({}));
  });

  describe('GIVEN a row that is not measured yet', () => {
    describe('WHEN it is drawn', () => {
      it('THEN there is no mark in a wrong place', () => {
        renderWithTheme(<Row fillsItem />);

        expect(screen.getByTestId('row')).toBeEmptyDOMElement();
      });
    });
  });

  describe('GIVEN a measured row', () => {
    describe('WHEN the mark covers the whole item', () => {
      it('THEN it has the height of the item', () => {
        renderWithTheme(<Row fillsItem />);
        act(() => screen.getByText('measure').click());

        expect(screen.getByTestId('row').querySelector('[style*="translateX"]')).toHaveStyle({
          top: '4px',
          height: '32px',
        });
      });
    });

    describe('WHEN the mark only underlines the item', () => {
      it('THEN it keeps its own height', () => {
        renderWithTheme(<Row fillsItem={false} />);
        act(() => screen.getByText('measure').click());

        expect(screen.getByTestId('row').querySelector('[style*="translateX"]')).toHaveStyle({
          height: '2px',
        });
      });
    });
  });
});

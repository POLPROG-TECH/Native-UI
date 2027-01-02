import { I18nManager } from 'react-native';
import { SegmentedControl } from '../../src/components/SegmentedControl';
import { Skeleton } from '../../src/components/Skeleton';
import { TooltipBubble } from '../../src/components/tooltip/TooltipBubble';
import { Switch } from '../../src/components/Switch';
import { NativeUIProvider } from '../../src/theme';
import { SWITCH_APPEARANCE } from '../../src/tokens/components/controls';
import { layOut } from '../shared/layOut';
import { captureResponder } from '../shared/panResponder';
import {
  act,
  animatedStyleMock,
  captureTheme,
  cleanup,
  evaluateAnimatedStyles,
  fireEvent,
  render,
  renderWithTheme,
  screen,
  settledTransforms,
} from '../test-utils';

const SEGMENT_WIDTH = 100;
const BLOCK_WIDTH = 120;

describe('SegmentedControl under a finger', () => {
  const renderPeriods = () => {
    const { fire } = captureResponder();
    const onChange = jest.fn();
    renderWithTheme(
      <SegmentedControl
        value="day"
        onChange={onChange}
        accessibilityLabel="Period"
        options={[
          { value: 'day', label: 'Day' },
          { value: 'week', label: 'Week', disabled: true },
          { value: 'month', label: 'Month' },
        ]}
      />,
    );
    const segments = screen.getAllByRole('radio');
    segments.forEach((segment, index) =>
      layOut(segment, { x: index * SEGMENT_WIDTH, width: SEGMENT_WIDTH, height: 32 }),
    );

    return { fire, onChange, segments };
  };

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('GIVEN a measured row with a disabled segment', () => {
    describe('WHEN the finger slides over it', () => {
      it('THEN each segment it reaches is chosen, except for the disabled one', () => {
        const { fire, onChange } = renderPeriods();

        fire('onPanResponderGrant', {}, { pageX: SEGMENT_WIDTH / 2 });
        fire('onPanResponderMove', { dx: SEGMENT_WIDTH });

        expect(onChange).not.toHaveBeenCalled();

        fire('onPanResponderMove', { dx: 2 * SEGMENT_WIDTH });
        fire('onPanResponderMove', { dx: 2 * SEGMENT_WIDTH + 1 });
        fire('onPanResponderMove', { dx: 9 * SEGMENT_WIDTH });

        expect(onChange.mock.calls).toEqual([['month']]);
      });
    });

    describe('WHEN a quick finger comes back before the app has drawn anything', () => {
      it('THEN the app hears the segment it ended on', () => {
        const { fire, onChange } = renderPeriods();

        act(() => {
          fire('onPanResponderGrant', {}, { pageX: SEGMENT_WIDTH / 2 });
          fire('onPanResponderMove', { dx: 2 * SEGMENT_WIDTH });
          fire('onPanResponderMove', { dx: 1 });
        });

        expect(onChange.mock.calls).toEqual([['month'], ['day']]);
      });
    });

    describe('WHEN the system takes the touch in the middle', () => {
      it('THEN what was chosen stays and the thumb is let go', () => {
        const { fire, onChange } = renderPeriods();
        act(() => {
          fire('onPanResponderGrant', {}, { pageX: SEGMENT_WIDTH / 2 });
          fire('onPanResponderMove', { dx: 2 * SEGMENT_WIDTH });
        });
        animatedStyleMock().mockClear();

        act(() => {
          fire('onPanResponderTerminate', { dx: 2 * SEGMENT_WIDTH });
        });

        expect(onChange.mock.calls).toEqual([['month']]);
        expect(settledTransforms().flat()).toContainEqual({ scale: 1 });
      });
    });

    describe('WHEN the finger rests on the selected segment', () => {
      it('THEN the thumb gives way until the finger lifts', () => {
        const { heldThumbScale } = captureTheme().components.segmentedControl;
        const { segments } = renderPeriods();
        const thumbScales = () =>
          settledTransforms()
            .flat()
            .filter((step) => 'scale' in step);
        animatedStyleMock().mockClear();

        fireEvent.mouseDown(segments[0] ?? document.body);

        expect(thumbScales()).toContainEqual({ scale: heldThumbScale });

        animatedStyleMock().mockClear();
        fireEvent.mouseUp(segments[0] ?? document.body);

        expect(thumbScales()).toContainEqual({ scale: 1 });
      });
    });
  });
});

describe('SegmentedControl with other options than before', () => {
  const periods = (values: string[], onChange = jest.fn()) => (
    <SegmentedControl
      value="year"
      onChange={onChange}
      options={values.map((value) => ({ value, label: value || 'Any' }))}
    />
  );
  const measure = () =>
    screen
      .getAllByRole('radio')
      .forEach((segment, index) =>
        layOut(segment, { x: index * SEGMENT_WIDTH, width: SEGMENT_WIDTH, height: 32 }),
      );

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('GIVEN a control whose segments were replaced', () => {
    describe('WHEN a finger slides over one of the new ones', () => {
      it('THEN that one is chosen, also when its value is empty', () => {
        const { fire } = captureResponder();
        const onChange = jest.fn();
        const { rerender } = render(periods(['day', 'week']), { wrapper: NativeUIProvider });
        measure();

        rerender(periods(['', 'year'], onChange));
        measure();
        act(() => {
          fire('onPanResponderGrant');
          fire('onPanResponderMove', { dx: SEGMENT_WIDTH / 2 });
        });

        expect(onChange.mock.calls).toEqual([['']]);
      });
    });
  });
});

describe('A themed Switch under a finger', () => {
  describe('GIVEN a switch that is on', () => {
    describe('WHEN a finger rests on its row', () => {
      it('THEN the thumb stretches towards the middle until the finger lifts', () => {
        const config = {
          colorMode: 'light',
          components: { switch: { appearance: SWITCH_APPEARANCE.themed } },
        } as const;
        const { trackWidth, trackHeight, heldThumbStretch } =
          captureTheme(config).components.switch;
        const end = trackWidth - trackHeight;
        renderWithTheme(<Switch value onValueChange={jest.fn()} label="Wi-Fi" />, { config });
        const row = screen.getByRole('switch');
        animatedStyleMock().mockClear();

        fireEvent.mouseDown(row);

        expect(settledTransforms()).toContainEqual([{ translateX: end - heldThumbStretch }]);

        animatedStyleMock().mockClear();
        fireEvent.mouseUp(row);

        expect(settledTransforms()).toContainEqual([{ translateX: end }]);
      });
    });
  });
});

describe('The light of a Skeleton', () => {
  const renderLight = () => {
    renderWithTheme(<Skeleton width={BLOCK_WIDTH} height={16} testID="block" />);
    const cover = screen.getByTestId('block').firstElementChild;
    layOut(cover, { width: BLOCK_WIDTH, height: 16 });

    return cover?.firstElementChild;
  };

  beforeEach(evaluateAnimatedStyles);

  afterEach(() => {
    I18nManager.isRTL = false;
    animatedStyleMock().mockImplementation(() => ({}));
  });

  describe('GIVEN a measured block', () => {
    describe('WHEN the light sets off', () => {
      it('THEN it waits out of sight on the side where reading starts', () => {
        const { sweepRadius } = captureTheme().components.skeleton;

        expect(renderLight()).toHaveStyle({ transform: `translateX(${-sweepRadius}px)` });

        cleanup();
        I18nManager.isRTL = true;

        expect(renderLight()).toHaveStyle({
          transform: `translateX(${BLOCK_WIDTH + sweepRadius}px)`,
        });
      });
    });
  });
});

describe('The arrow of a Tooltip', () => {
  const arrowOf = (placement: 'top' | 'bottom') => {
    const { unmount } = renderWithTheme(
      <TooltipBubble
        content="Copy link"
        isVisible
        isInstant={false}
        placement={placement}
        position={{ placement, shiftX: 0, arrowShiftX: 12 }}
        onLayout={jest.fn()}
        testID="bubble"
      />,
    );
    const arrow = screen.getByTestId('bubble').nextElementSibling;
    const style = arrow instanceof HTMLElement ? { ...pick(arrow.style) } : null;
    unmount();

    return style;
  };

  const pick = ({ top, bottom, transform }: CSSStyleDeclaration) => ({ top, bottom, transform });

  describe('GIVEN a bubble that was moved aside to stay on the screen', () => {
    describe('WHEN it is above or below its trigger', () => {
      it('THEN the arrow is on the side of the trigger and still points at it', () => {
        const half = captureTheme().components.tooltip.arrowSize / 2;
        const transform = 'translateX(12px) rotate(45deg)';

        expect(arrowOf('top')).toEqual({ top: '', bottom: `-${half}px`, transform });
        expect(arrowOf('bottom')).toEqual({ top: `-${half}px`, bottom: '', transform });
      });
    });
  });
});

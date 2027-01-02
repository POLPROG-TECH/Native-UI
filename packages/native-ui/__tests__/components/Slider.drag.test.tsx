import { useState, type ReactNode } from 'react';
import { I18nManager } from 'react-native';
import { Slider, type SliderProps } from '../../src/components/Slider';
import { SLIDER_EVENT, type SliderMessage } from '../../src/components/slider/sliderMessages';
import { useSliderDrag } from '../../src/components/slider/useSliderDrag';
import { useSliderPlace } from '../../src/components/slider/useSliderPlace';
import { NativeUIProvider } from '../../src/theme';
import { configureHaptics } from '../../src/utils/haptics';
import { fingerOn } from '../shared/finger';
import { layOut } from '../shared/layOut';
import { captureResponder } from '../shared/panResponder';
import {
  act,
  cleanup,
  createHapticsMock,
  renderHook,
  renderWithTheme,
  screen,
} from '../test-utils';

const PERCENT = { min: 0, max: 100, step: 10 };
/* A 224pt row with a 24pt thumb leaves exactly 200pt of travel: 2pt per unit. */
const ROW_WIDTH = 224;
const THUMB_SIZE = 24;
const ROW_START = THUMB_SIZE / 2;
const MIDDLE = ROW_START + 100;
const CONFIG = { colorMode: 'light', components: { slider: { thumbSize: THUMB_SIZE } } } as const;

function setup({ value = 0, step = PERCENT.step, width = ROW_WIDTH } = {}) {
  const onMessage = jest.fn<void, [SliderMessage]>();
  const wrapper = ({ children }: { children: ReactNode }) => (
    <NativeUIProvider config={CONFIG}>{children}</NativeUIProvider>
  );
  const range = { ...PERCENT, step };
  const { result } = renderHook(
    () => {
      const place = useSliderPlace(value / PERCENT.max, false);

      return { place, plan: useSliderDrag(place, { value, range, disabled: false, onMessage }) };
    },
    { wrapper },
  );

  act(() => result.current.place.width.set(width));

  return {
    finger: fingerOn(() => result.current.plan),
    tap: (x: number) => act(() => result.current.plan.onTap?.({ x })),
    place: result.current.place,
    said: (event: SliderMessage['event']) =>
      onMessage.mock.calls.flatMap(([message]) =>
        message.event === event && 'value' in message ? [message.value] : [],
      ),
  };
}

const { changed, completed } = SLIDER_EVENT;

describe('A finger on a Slider', () => {
  afterEach(() => {
    jest.restoreAllMocks();
    I18nManager.isRTL = false;
  });

  describe('GIVEN a measured slider with steps', () => {
    describe('WHEN a finger comes down and nothing else happens', () => {
      it('THEN the value does not change yet, so a scroll can still begin', () => {
        const { finger, place, said } = setup();

        finger.touch(MIDDLE);

        expect(said(changed)).toEqual([]);
        expect(place.held.get()).toBe(1);
      });
    });

    describe('WHEN it is tapped in the middle', () => {
      it('THEN the thumb goes to the step under the finger and the change is complete', () => {
        const { finger, place, said } = setup();

        finger.tap(MIDDLE);

        expect(said(changed)).toEqual([50]);
        expect(said(completed)).toEqual([50]);
        expect(place.place.get()).toBe(0.5);
        expect(place.held.get()).toBe(0);
      });
    });

    describe('WHEN the gesture engine reports a tap by itself', () => {
      it('THEN the thumb waits for the app, which may keep its value', () => {
        const { tap, place, said } = setup();

        tap(MIDDLE);

        expect(said(changed)).toEqual([50]);
        expect(said(completed)).toEqual([50]);
        expect(place.place.get()).toBe(0);
      });
    });

    describe('WHEN the tap lands on the value it already has', () => {
      it('THEN no change is reported', () => {
        const { finger, said } = setup({ value: 50 });

        finger.tap(MIDDLE);

        expect(said(changed)).toEqual([]);
      });
    });

    describe('WHEN the finger drags sideways', () => {
      it('THEN every new step is reported once and the last one completes', () => {
        const { finger, place, said } = setup();

        finger.touch(ROW_START);
        finger.move({ dx: 18 });
        finger.move({ dx: 21 });
        finger.move({ dx: 41 });

        expect(said(changed)).toEqual([10, 20]);
        expect(place.place.get()).toBe(0.2);

        finger.release({ dx: 61 });

        expect(said(changed)).toEqual([10, 20, 30]);
        expect(said(completed)).toEqual([30]);
      });
    });

    describe('WHEN the finger moves mostly up or down', () => {
      it('THEN the value stays', () => {
        const { finger, said } = setup();

        finger.touch(MIDDLE);
        finger.move({ dx: 8, dy: 60 });
        finger.lose();

        expect(said(changed)).toEqual([]);
        expect(said(completed)).toEqual([]);
      });
    });

    describe('WHEN the system takes the touch in the middle of a drag', () => {
      it('THEN the last reported value still completes, once', () => {
        const { finger, said } = setup();

        finger.touch(MIDDLE);
        finger.move({ dx: 40 });
        finger.lose();

        expect(said(changed)).toEqual([70]);
        expect(said(completed)).toEqual([70]);
      });
    });

    describe('WHEN the finger goes past an end of the track', () => {
      it('THEN the value stops there and the slider gives way until the finger lifts', () => {
        const { finger, place, said } = setup();

        finger.touch(ROW_START);
        finger.move({ dx: 100 });

        expect(place.overdrag.get()).toBe(0);

        finger.move({ dx: 230 });

        expect(said(changed)).toEqual([50, 100]);
        expect(place.overdrag.get()).toBeGreaterThan(0);

        finger.move({ dx: -15 });

        expect(place.overdrag.get()).toBeLessThan(0);

        finger.release({ dx: -15 });

        expect(place.overdrag.get()).toBe(0);
        expect(said(completed)).toEqual([0]);
      });
    });
  });

  describe('GIVEN a slider without steps', () => {
    describe('WHEN the finger drags', () => {
      it('THEN the thumb is exactly under it', () => {
        const { finger, place, said } = setup({ step: 0 });

        finger.touch(ROW_START);
        finger.move({ dx: 33 });

        expect(place.place.get()).toBeCloseTo(0.165);
        expect(said(changed)[0]).toBeCloseTo(16.5);
      });
    });
  });

  describe('GIVEN a right-to-left layout', () => {
    describe('WHEN it is tapped a quarter of the way from the left', () => {
      it('THEN the value is measured from the right edge', () => {
        I18nManager.isRTL = true;
        const { finger, said } = setup();

        finger.tap(ROW_START + 50);

        expect(said(changed)).toEqual([80]);
      });
    });
  });

  describe('GIVEN a slider that is not measured yet', () => {
    describe('WHEN it is tapped', () => {
      it('THEN the value falls back to the minimum instead of NaN', () => {
        const { finger, said } = setup({ value: 30, width: 0 });

        finger.tap(80);

        expect(said(changed)).toEqual([0]);
      });
    });
  });
});

describe('Slider and the app', () => {
  const renderSlider = (props: Partial<SliderProps> = {}) => {
    const { fire } = captureResponder();
    const onValueChange = jest.fn();
    const onSlidingComplete = jest.fn();

    function Volume() {
      const [value, setValue] = useState(0);

      return (
        <Slider
          value={value}
          onValueChange={(next) => {
            onValueChange(next);
            setValue(next);
          }}
          onSlidingComplete={onSlidingComplete}
          maximumValue={PERCENT.max}
          step={PERCENT.step}
          accessibilityLabel="Volume"
          testID="volume"
          {...props}
        />
      );
    }

    renderWithTheme(<Volume />, { config: CONFIG });
    layOut(screen.getByTestId('volume'), { width: ROW_WIDTH, height: THUMB_SIZE });

    return {
      fire: (...args: Parameters<typeof fire>) => act(() => void fire(...args)),
      onValueChange,
      onSlidingComplete,
    };
  };

  const drag = (fire: ReturnType<typeof renderSlider>['fire']) => {
    fire('onPanResponderGrant', {}, { locationX: ROW_START });
    fire('onPanResponderMove', { dx: 100 });
    fire('onPanResponderMove', { dx: 101 });
    fire('onPanResponderRelease', { dx: 101 });
  };

  let haptics: ReturnType<typeof createHapticsMock>;

  beforeEach(() => {
    haptics = createHapticsMock();
    configureHaptics(haptics);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('GIVEN a slider in an app that keeps its value', () => {
    describe('WHEN a finger drags it to another step', () => {
      it('THEN the app hears the value once and the hand feels one tick', () => {
        const { fire, onValueChange, onSlidingComplete } = renderSlider();

        drag(fire);

        expect(onValueChange.mock.calls).toEqual([[50]]);
        expect(onSlidingComplete.mock.calls).toEqual([[50]]);
        expect(haptics.selection).toHaveBeenCalledTimes(1);
        expect(screen.getByLabelText('Volume')).toHaveAttribute('aria-valuenow', '50');
      });
    });
  });

  describe('GIVEN an app that is too busy to draw every value', () => {
    describe('WHEN a finger comes back to the value that is still on the screen', () => {
      it('THEN the app hears that one too', () => {
        const { fire, onValueChange } = renderSlider();

        act(() => {
          fire('onPanResponderGrant', {}, { locationX: ROW_START });
          fire('onPanResponderMove', { dx: 21 });
          fire('onPanResponderMove', { dx: 1 });
        });

        expect(onValueChange.mock.calls).toEqual([[10], [0]]);
        expect(screen.getByLabelText('Volume')).toHaveAttribute('aria-valuenow', '0');
      });
    });
  });

  describe('GIVEN a slider without ticks and one without steps', () => {
    describe('WHEN a finger drags them', () => {
      it('THEN the phone stays silent', () => {
        drag(renderSlider({ haptic: false }).fire);
        cleanup();
        drag(renderSlider({ step: 0 }).fire);

        expect(haptics.selection).not.toHaveBeenCalled();
      });
    });
  });
});

import { Platform } from 'react-native';
import { Slider } from '../../src/components/Slider';
import { ADJUST_ACTIONS, useSliderAdjust } from '../../src/components/slider/useSliderAdjust';
import { createAccessibilityActionEvent } from '../shared/events';
import { captureResponder } from '../shared/panResponder';
import {
  act,
  captureTheme,
  defined,
  renderHook,
  renderWithTheme,
  screen,
  settledStyles,
} from '../test-utils';

const PERCENT = { min: 0, max: 100, step: 10 };

describe('The thumb of a Slider', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('GIVEN a finger on the slider', () => {
    describe('WHEN it holds the thumb and lets it go', () => {
      it('THEN the thumb grows under it and shrinks back', () => {
        const { heldThumbScale } = captureTheme().components.slider;
        const { fire } = captureResponder();
        renderWithTheme(
          <Slider value={40} onValueChange={jest.fn()} accessibilityLabel="Volume" />,
        );

        act(() => void fire('onPanResponderGrant'));

        expect(settledStyles()).toContainEqual({ transform: [{ scale: heldThumbScale }] });

        act(() => void fire('onPanResponderTerminate'));

        expect(settledStyles()).not.toContainEqual({ transform: [{ scale: heldThumbScale }] });
      });
    });
  });
});

describe('The value above the thumb of a Slider', () => {
  const renderVolume = (props: { showValue?: boolean }) =>
    renderWithTheme(
      <Slider
        value={40}
        maximumValue={100}
        onValueChange={jest.fn()}
        accessibilityLabel="Volume"
        formatValue={(value) => `${value}%`}
        {...props}
      />,
    );

  const holdVolume = () => {
    const { fire } = captureResponder();
    renderVolume({ showValue: true });
    act(() => void fire('onPanResponderGrant'));
  };

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('GIVEN a slider that shows its value', () => {
    describe('WHEN nobody holds it', () => {
      it('THEN nothing invisible lies over what is above the slider', () => {
        renderVolume({ showValue: true });

        expect(screen.queryByText('40%')).not.toBeInTheDocument();
      });
    });

    describe('WHEN a finger holds it', () => {
      it('THEN the text is there for the eyes only, the slider itself says it', () => {
        holdVolume();

        expect(screen.getByText('40%').closest('[aria-hidden="true"]')).not.toBeNull();
        expect(screen.getByLabelText('Volume')).toHaveAttribute('aria-valuetext', '40%');
      });
    });
  });

  describe.each([
    ['android', true],
    ['web', false],
  ] as const)('GIVEN the same slider on %s', (os, needsRoom) => {
    describe('WHEN a finger holds it', () => {
      it('THEN a value wider than the thumb is not cut, and the page does not get wider', () => {
        jest.replaceProperty(Platform, 'OS', os);
        holdVolume();

        const room = screen.getByText('40%').parentElement?.parentElement;
        const margin = parseFloat(room?.style.marginLeft || '0');

        expect(margin < 0).toBe(needsRoom);
      });
    });
  });

  describe('GIVEN a slider that does not', () => {
    describe('WHEN it is drawn', () => {
      it('THEN there is no text', () => {
        renderVolume({});

        expect(screen.queryByText('40%')).not.toBeInTheDocument();
      });
    });
  });
});

describe('Slider', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('GIVEN a browser page that runs from right to left', () => {
    beforeEach(() => {
      Platform.OS = 'web';
      document.documentElement.dir = 'rtl';
    });

    afterEach(() => {
      Platform.OS = 'ios';
      document.documentElement.dir = '';
    });

    describe('WHEN the slider stands at 40 of 100', () => {
      it('THEN the thumb is as far from the right edge as the fill reaches', () => {
        renderWithTheme(
          <Slider
            accessibilityLabel="Volume"
            value={0.4}
            onValueChange={() => {}}
            testID="volume"
          />,
        );

        expect(screen.getByTestId('volume-thumb')).toHaveStyle({ right: '40%' });
      });
    });
  });

  describe('GIVEN a finger that comes down on the slider', () => {
    const claims = (disabled: boolean) => {
      const { fire } = captureResponder();
      renderWithTheme(
        <Slider
          value={40}
          onValueChange={jest.fn()}
          disabled={disabled}
          accessibilityLabel="Volume"
        />,
      );

      return fire('onStartShouldSetPanResponder');
    };

    describe('WHEN the slider is enabled or disabled', () => {
      it('THEN only the enabled one takes the touch from the views around it', () => {
        expect(claims(false)).toBe(true);
        expect(claims(true)).toBe(false);
      });
    });
  });

  describe('GIVEN a screen reader adjusting the slider', () => {
    describe('WHEN the increment action arrives', () => {
      it('THEN the value moves one step up and the change is completed', () => {
        const onValueChange = jest.fn();
        const onSlidingComplete = jest.fn();
        const { result } = renderHook(() =>
          useSliderAdjust({
            value: 40,
            range: PERCENT,
            continuousStepRatio: 0.1,
            onValueChange,
            onSlidingComplete,
          }),
        );

        result.current(createAccessibilityActionEvent(ADJUST_ACTIONS.increment));

        expect(onValueChange).toHaveBeenCalledWith(50);
        expect(onSlidingComplete).toHaveBeenCalledWith(50);
      });
    });

    describe('WHEN the decrement action arrives', () => {
      it('THEN the value moves one step down', () => {
        const onValueChange = jest.fn();
        const { result } = renderHook(() =>
          useSliderAdjust({
            value: 40,
            range: PERCENT,
            continuousStepRatio: 0.1,
            onValueChange,
            onSlidingComplete: undefined,
          }),
        );

        result.current(createAccessibilityActionEvent(ADJUST_ACTIONS.decrement));

        expect(onValueChange).toHaveBeenCalledWith(30);
      });
    });
  });

  describe('GIVEN a slider already at its maximum', () => {
    describe('WHEN the increment action arrives', () => {
      it('THEN no change is reported, as for a key press at the bound', () => {
        const onValueChange = jest.fn();
        const onSlidingComplete = jest.fn();
        const { result } = renderHook(() =>
          useSliderAdjust({
            value: 100,
            range: PERCENT,
            continuousStepRatio: 0.1,
            onValueChange,
            onSlidingComplete,
          }),
        );

        result.current(createAccessibilityActionEvent(ADJUST_ACTIONS.increment));

        expect(onValueChange).not.toHaveBeenCalled();
        expect(onSlidingComplete).not.toHaveBeenCalled();
      });
    });
  });

  describe('GIVEN a rendered slider at 40 of 100', () => {
    describe('WHEN its accessibility value is read', () => {
      it('THEN the range, the value and the formatted text are exposed', () => {
        renderWithTheme(
          <Slider
            accessibilityLabel="Volume"
            value={40}
            onValueChange={() => {}}
            maximumValue={100}
            step={10}
            formatValue={(value) => `${value}%`}
          />,
        );

        const slider = screen.getByLabelText('Volume');

        expect(slider).toHaveAttribute('aria-valuenow', '40');
        expect(slider).toHaveAttribute('aria-valuemax', '100');
        expect(slider).toHaveAttribute('aria-valuetext', '40%');
      });
    });

    describe('WHEN the fill is inspected', () => {
      it('THEN it covers the same share of the track as the value', () => {
        renderWithTheme(
          <Slider
            accessibilityLabel="Volume"
            value={40}
            onValueChange={() => {}}
            maximumValue={100}
            color="#112233"
            testID="volume"
          />,
        );

        const track = defined(screen.getByTestId('volume').firstElementChild?.firstElementChild);

        expect(track.lastElementChild).toHaveStyle({ width: '40%', backgroundColor: '#112233' });
      });
    });
  });
});

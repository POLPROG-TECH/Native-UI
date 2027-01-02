import React from 'react';
import { Text, type Pressable } from 'react-native';
import { fireEvent, screen } from '@testing-library/react';
import { PressableScale, type PressableScaleProps } from '../../src/primitives/PressableScale';
import { withSpring } from 'react-native-reanimated';
import type { NativeUIConfig } from '../../src/theme/types';
import { MOTION_PRESET, type MotionPreset } from '../../src/tokens/motion';
import { captureTheme, renderWithTheme } from '../test-utils';

type ScaleOptions = Omit<PressableScaleProps, 'children'>;

function renderScale(props: ScaleOptions = {}, config?: Omit<NativeUIConfig, 'colorMode'>) {
  renderWithTheme(
    <PressableScale accessibilityRole="button" {...props}>
      <Text>Tap</Text>
    </PressableScale>,
    { config: { colorMode: 'light', ...config } },
  );

  return screen.getByRole('button');
}

function pressInAndOut(target: HTMLElement) {
  fireEvent.mouseDown(target);
  fireEvent.mouseUp(target);
}

describe('PressableScale', () => {
  describe('GIVEN a PressableScale with an onPress spy', () => {
    describe('WHEN the underlying button is clicked', () => {
      it('THEN onPress is fired exactly once', () => {
        const onPress = jest.fn();
        const button = renderScale({ onPress });

        fireEvent.click(button);

        expect(button).toHaveTextContent('Tap');
        expect(onPress).toHaveBeenCalledTimes(1);
      });
    });
  });

  describe('GIVEN PressableScale with onPressIn/onPressOut spies', () => {
    describe('WHEN mousedown/mouseup fires on the element', () => {
      it('THEN each lifecycle handler is called exactly once', () => {
        const onPressIn = jest.fn();
        const onPressOut = jest.fn();

        pressInAndOut(renderScale({ onPressIn, onPressOut }));

        expect(onPressIn).toHaveBeenCalledTimes(1);
        expect(onPressOut).toHaveBeenCalledTimes(1);
      });
    });
  });

  describe('GIVEN a PressableScale with a ref', () => {
    describe('WHEN it is mounted', () => {
      it('THEN the ref points to the pressable element', () => {
        const ref = React.createRef<React.ComponentRef<typeof Pressable>>();

        renderWithTheme(
          <PressableScale ref={ref} accessibilityRole="button">
            <Text>Tap</Text>
          </PressableScale>,
        );

        expect(ref.current).toBe(screen.getByRole('button'));
      });
    });
  });
});

describe('PressableScale spring', () => {
  const withSpringMock = jest.mocked(withSpring);

  beforeEach(() => {
    withSpringMock.mockClear();
  });

  describe('GIVEN a PressableScale without scaleTo under the default theme', () => {
    describe('WHEN it is pressed and released', () => {
      it('THEN it springs to 0.97 and back to 1 with the default spring config', () => {
        pressInAndOut(renderScale());

        const { springDamping, springStiffness } = captureTheme().components.pressable;
        const spring = { mass: 1, damping: springDamping, stiffness: springStiffness };
        expect(withSpringMock).toHaveBeenNthCalledWith(1, 0.97, spring);
        expect(withSpringMock).toHaveBeenNthCalledWith(2, 1, spring);
      });
    });
  });

  describe('GIVEN the motion presets', () => {
    const dampingRatio = (motion: MotionPreset) => {
      const { springDamping, springStiffness } = captureTheme({ motion }).components.pressable;

      return springDamping / (2 * Math.sqrt(springStiffness));
    };

    describe('WHEN the damping of the spring is compared to the critical one', () => {
      it('THEN a calm button lands softly and a lively one bounces the most', () => {
        expect(dampingRatio(MOTION_PRESET.calm)).toBeCloseTo(1);
        expect(dampingRatio(MOTION_PRESET.balanced)).toBeLessThan(1);
        expect(dampingRatio(MOTION_PRESET.lively)).toBeLessThan(
          dampingRatio(MOTION_PRESET.balanced),
        );
      });
    });
  });

  describe('GIVEN app-wide pressable token overrides', () => {
    describe('WHEN it is pressed and released', () => {
      it('THEN both springs use the overridden tokens', () => {
        const pressable = { scaleTo: 0.9, springDamping: 20, springStiffness: 300 };

        pressInAndOut(renderScale({}, { components: { pressable } }));

        const spring = { mass: 1, damping: 20, stiffness: 300 };
        expect(withSpringMock).toHaveBeenNthCalledWith(1, 0.9, spring);
        expect(withSpringMock).toHaveBeenNthCalledWith(2, 1, spring);
      });
    });
  });

  describe('GIVEN a scale token and a conflicting scaleTo prop', () => {
    describe('WHEN it is pressed', () => {
      it('THEN the prop value is used', () => {
        const button = renderScale(
          { scaleTo: 0.8 },
          { components: { pressable: { scaleTo: 0.9 } } },
        );

        fireEvent.mouseDown(button);

        expect(withSpringMock).toHaveBeenCalledWith(0.8, expect.anything());
      });
    });
  });

  describe('GIVEN a user who asked for less motion', () => {
    describe('WHEN a PressableScale is pressed and released', () => {
      it('THEN it does not move', () => {
        pressInAndOut(renderScale({}, { reduceAnimations: true }));

        expect(withSpringMock).not.toHaveBeenCalled();
      });

      it('THEN one with respectReduceAnimations={false} still gives its essential feedback', () => {
        const { scaleTo } = captureTheme().components.pressable;

        pressInAndOut(renderScale({ respectReduceAnimations: false }, { reduceAnimations: true }));

        expect(withSpringMock.mock.calls.map(([scale]) => scale)).toEqual([scaleTo, 1]);
      });
    });
  });
});

import React from 'react';
import { act, renderHook } from '@testing-library/react';
import {
  usePressableScale,
  type UsePressableScaleOptions,
} from '../../src/primitives/PressableScale';
import { NativeUIProvider } from '../../src/theme';
import type { NativeUIConfig } from '../../src/theme/types';
import { animatedStyleMock, captureTheme, evaluateAnimatedStyles } from '../test-utils';

interface HookSetup {
  scaleTo?: number;
  options?: UsePressableScaleOptions;
  reduceAnimations?: boolean;
}

function pressedAndReleasedStyles({ scaleTo, options, reduceAnimations }: HookSetup) {
  const config: NativeUIConfig = { colorMode: 'light', reduceAnimations };
  const { result, rerender } = renderHook(() => usePressableScale(scaleTo, options), {
    wrapper: ({ children }: { children: React.ReactNode }) => (
      <NativeUIProvider config={config}>{children}</NativeUIProvider>
    ),
  });
  const styleAfter = (change: () => void) => {
    act(change);
    rerender();

    return result.current.animatedStyle;
  };

  return {
    pressed: styleAfter(() => result.current.handlers.onPressIn()),
    released: styleAfter(() => result.current.handlers.onPressOut()),
  };
}

const scaled = (scale: number) => ({ transform: [{ scale }] });

describe('usePressableScale', () => {
  beforeEach(() => {
    evaluateAnimatedStyles();
  });

  afterEach(() => {
    animatedStyleMock().mockImplementation(() => ({}));
  });

  describe('GIVEN a custom scale factor', () => {
    describe('WHEN the press starts and ends', () => {
      it('THEN the style shrinks to that factor and grows back to full size', () => {
        const { pressed, released } = pressedAndReleasedStyles({ scaleTo: 0.9 });

        expect(pressed).toEqual(scaled(0.9));
        expect(released).toEqual(scaled(1));
      });
    });
  });

  describe('GIVEN no scale factor', () => {
    describe('WHEN the press starts', () => {
      it('THEN the style shrinks to the factor of the theme', () => {
        const { scaleTo } = captureTheme().components.pressable;

        expect(pressedAndReleasedStyles({}).pressed).toEqual(scaled(scaleTo));
      });
    });
  });

  describe('GIVEN a theme that reduces animations', () => {
    describe('WHEN the press starts', () => {
      it('THEN the style has no scale at all', () => {
        const { pressed } = pressedAndReleasedStyles({ scaleTo: 0.9, reduceAnimations: true });

        expect(pressed).toEqual({});
      });

      it('THEN a caller that opts out still gets the pressed scale', () => {
        const { pressed } = pressedAndReleasedStyles({
          scaleTo: 0.9,
          options: { respectReduceAnimations: false },
          reduceAnimations: true,
        });

        expect(pressed).toEqual(scaled(0.9));
      });
    });
  });
});

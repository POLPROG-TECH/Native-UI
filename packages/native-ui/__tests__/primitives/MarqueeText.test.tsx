import { act, renderHook, screen } from '@testing-library/react';
import { I18nManager } from 'react-native';
import * as Reanimated from 'react-native-reanimated';
import { MarqueeText } from '../../src/primitives/MarqueeText';
import { useMarquee, type MarqueeOptions } from '../../src/primitives/marquee/useMarquee';
import { NativeUIProvider } from '../../src/theme';
import { createLayoutEvent } from '../shared/events';
import { captureTheme, renderWithTheme } from '../test-utils';

const CONTAINER_WIDTH = 100;
const TEXT_WIDTH = 200;

function runMarquee(options: MarqueeOptions = {}) {
  const withTiming = jest.spyOn(Reanimated, 'withTiming').mockClear();
  const withDelay = jest.spyOn(Reanimated, 'withDelay').mockClear();
  const { result } = renderHook(() => useMarquee(options), {
    wrapper: ({ children }) => (
      <NativeUIProvider config={{ colorMode: 'light' }}>{children}</NativeUIProvider>
    ),
  });
  act(() => result.current.onContainerLayout(createLayoutEvent(CONTAINER_WIDTH)));
  act(() => result.current.onMeasureLayout(createLayoutEvent(TEXT_WIDTH)));

  return {
    moveBy: withTiming.mock.calls.map(([offset]) => offset),
    durations: withTiming.mock.calls.map(([, config]) => config?.duration),
    pauses: withDelay.mock.calls.map(([pause]) => pause),
  };
}

function visibleText(text: string) {
  return screen.getByText(text, { ignore: '[aria-hidden="true"] *' });
}

describe('MarqueeText', () => {
  describe('GIVEN a MarqueeText without an explicit accessibilityLabel', () => {
    describe('WHEN the component is rendered', () => {
      it('THEN the text is visible and is also the accessible name', () => {
        renderWithTheme(<MarqueeText text="Now playing" />);

        expect(visibleText('Now playing')).toBeInTheDocument();
        expect(screen.getByLabelText('Now playing')).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a MarqueeText with a custom aria label', () => {
    describe('WHEN the component is rendered', () => {
      it('THEN the custom aria label is exposed instead', () => {
        renderWithTheme(<MarqueeText text="Verbose version" accessibilityLabel="Short label" />);

        expect(screen.getByLabelText('Short label')).toBeInTheDocument();
        expect(screen.queryByLabelText('Verbose version')).not.toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a MarqueeText rendered in the dark theme without a style colour', () => {
    describe('WHEN the visible text is inspected', () => {
      it('THEN it uses the theme textPrimary so it stays readable on dark surfaces', () => {
        const dark = { colorMode: 'dark' } as const;
        const { textPrimary } = captureTheme(dark).colors;

        renderWithTheme(<MarqueeText text="Readable" />, { config: dark });

        expect(visibleText('Readable')).toHaveStyle({ color: textPrimary });
      });
    });
  });

  describe('GIVEN a MarqueeText with an explicit style colour', () => {
    describe('WHEN the visible text is inspected', () => {
      it('THEN the caller colour overrides the theme default', () => {
        const brand = '#ff0000';

        renderWithTheme(<MarqueeText text="Branded" style={{ color: brand }} />);

        expect(visibleText('Branded')).toHaveStyle({ color: brand });
      });
    });
  });

  describe('GIVEN a width that the browser rounded down to whole points', () => {
    describe('WHEN the text scrolls', () => {
      it('THEN it gets more room than that, so its last letters are not cut', () => {
        const { result } = renderHook(() => useMarquee({}), {
          wrapper: ({ children }) => <NativeUIProvider>{children}</NativeUIProvider>,
        });

        act(() => result.current.onContainerLayout(createLayoutEvent(CONTAINER_WIDTH)));
        act(() => result.current.onMeasureLayout(createLayoutEvent(TEXT_WIDTH)));

        const roomy = TEXT_WIDTH + 1;

        expect(result.current.scrollStyle).toContainEqual({ width: roomy, maxWidth: roomy });
      });
    });
  });

  describe('GIVEN a text wider than its container', () => {
    afterEach(() => {
      jest.restoreAllMocks();
      I18nManager.isRTL = false;
    });

    describe('WHEN the loop is built from the theme', () => {
      it('THEN it scrolls the hidden part plus the gap and back, with a pause before each way', () => {
        const { gap, speed, pauseDurationMs } = captureTheme().components.marqueeText;
        const distance = TEXT_WIDTH - CONTAINER_WIDTH + gap;
        const duration = (distance / speed) * 1000;

        expect(runMarquee()).toEqual({
          moveBy: [-distance, 0],
          durations: [duration, duration],
          pauses: [pauseDurationMs, pauseDurationMs],
        });
      });
    });

    describe('WHEN the loop is tuned by the caller', () => {
      it('THEN gap, speed and pause come from the options', () => {
        const loop = runMarquee({ gap: 20, speed: 60, pauseDuration: 500 });

        expect(loop).toEqual({
          moveBy: [-120, 0],
          durations: [2000, 2000],
          pauses: [500, 500],
        });
      });

      it('THEN an overflow inside the tolerance does not scroll', () => {
        expect(runMarquee({ overflowTolerance: TEXT_WIDTH - CONTAINER_WIDTH }).moveBy).toEqual([]);
      });
    });

    describe('WHEN the layout is right to left', () => {
      it('THEN the text moves right, toward its hidden end', () => {
        I18nManager.isRTL = true;

        expect(runMarquee({ gap: 40 }).moveBy).toEqual([140, 0]);
      });
    });
  });
});

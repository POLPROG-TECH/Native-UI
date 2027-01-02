import { Activity } from 'react';
import { renderToString } from 'react-dom/server';
import { act, render } from '@testing-library/react';
import { Dimensions, I18nManager } from 'react-native';
import { ConfettiOverlay, type ConfettiOverlayProps } from '../../src/components/ConfettiOverlay';
import { NativeUIProvider } from '../../src/theme';
import {
  animatedStyleMock,
  captureTheme,
  renderWithTheme,
  settledStyles,
  settledTransforms,
} from '../test-utils';

const burst = (props: ConfettiOverlayProps) => (
  <NativeUIProvider config={{ colorMode: 'light' }}>
    <ConfettiOverlay particleCount={3} duration={1000} {...props} />
  </NativeUIProvider>
);

/** A piece has faded out by the time it is this far down. */
const LOWER_THIRD = 2 / 3;

function piecesIn(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(':scope > * > *'));
}

describe('ConfettiOverlay', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });
  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
    I18nManager.isRTL = false;
  });

  describe('GIVEN a ConfettiOverlay configured with visible={false}', () => {
    describe('WHEN the component is rendered', () => {
      it('THEN no confetti wrapper is mounted', () => {
        const { container } = renderWithTheme(<ConfettiOverlay visible={false} />);

        expect(container.firstChild).toBeNull();
      });
    });
  });

  describe('GIVEN a phone that runs from right to left', () => {
    describe('WHEN a burst is on the screen', () => {
      it('THEN its pieces start at the left edge, where their way across the screen is counted from', () => {
        I18nManager.isRTL = true;
        const { container } = renderWithTheme(<ConfettiOverlay visible />);

        expect(container.firstChild).toHaveStyle({ direction: 'ltr' });
      });
    });
  });

  describe('GIVEN a visible ConfettiOverlay', () => {
    describe('WHEN it sets no count and no colors', () => {
      it('THEN the theme decides how many pieces fall and in which colors', () => {
        const { particleCount, colors } = captureTheme().components.confetti;
        const { container } = renderWithTheme(<ConfettiOverlay visible />);

        const painted = piecesIn(container).map(({ style }) => style.backgroundColor);

        expect(painted).toHaveLength(particleCount);
        expect(new Set(painted).size).toBe(colors.length);
      });
    });

    describe('WHEN it brings its own count and colors', () => {
      it('THEN the pieces take the colors in turn', () => {
        const { container } = renderWithTheme(
          <ConfettiOverlay visible particleCount={3} colors={['#ff0000', '#00ff00']} />,
        );

        const painted = piecesIn(container).map(({ style }) => style.backgroundColor);

        expect(painted).toEqual(['rgb(255, 0, 0)', 'rgb(0, 255, 0)', 'rgb(255, 0, 0)']);
      });
    });

    describe('WHEN a piece lands', () => {
      it('THEN a transform took it to the bottom of the screen, which costs no layout on the way', () => {
        animatedStyleMock().mockClear();
        renderWithTheme(<ConfettiOverlay visible particleCount={1} />);
        const { height } = Dimensions.get('window');

        const [[, fall] = []] = settledTransforms();

        expect(settledStyles()).toContainEqual(expect.objectContaining({ opacity: 0 }));
        expect(fall).toEqual({ translateY: expect.any(Number) });
        expect(Object.values(fall ?? {})[0]).toBeGreaterThan(height * LOWER_THIRD);
      });
    });

    describe('WHEN its screen renders again during the burst', () => {
      it('THEN the pieces keep the size they started with', () => {
        const { container, rerender } = render(burst({ visible: true }));
        const sizesOf = () => piecesIn(container).map(({ style }) => style.width);
        const before = sizesOf();

        rerender(burst({ visible: true }));

        expect(sizesOf()).toEqual(before);
      });
    });
  });

  describe('GIVEN a visible ConfettiOverlay with an onComplete spy and a known duration', () => {
    describe('WHEN the full duration elapses', () => {
      it('THEN onComplete is called exactly once', () => {
        const onComplete = jest.fn();
        renderWithTheme(
          <ConfettiOverlay
            visible
            forceAnimation
            particleCount={3}
            duration={1000}
            onComplete={onComplete}
          />,
        );

        act(() => {
          jest.advanceTimersByTime(1001);
        });

        expect(onComplete).toHaveBeenCalledTimes(1);
      });
    });
  });

  describe('GIVEN a ConfettiOverlay with particleCount=0', () => {
    describe('WHEN the component is rendered', () => {
      it('THEN the overlay is there without any piece', () => {
        const { container } = renderWithTheme(<ConfettiOverlay visible particleCount={0} />);

        expect(container.firstChild).toBeInTheDocument();
        expect(piecesIn(container)).toEqual([]);
      });
    });
  });

  describe('GIVEN an overlay in reduce-motion mode', () => {
    const config = { reduceAnimations: true };

    describe('WHEN it turns visible', () => {
      it('THEN no pieces are mounted, but completion is reported', () => {
        const onComplete = jest.fn();
        const { container } = renderWithTheme(<ConfettiOverlay visible onComplete={onComplete} />, {
          config,
        });

        expect(container.firstChild).toBeNull();
        expect(onComplete).toHaveBeenCalledTimes(1);
      });
    });

    describe('WHEN React hides its page and shows it again', () => {
      it('THEN completion is not reported again', () => {
        const onComplete = jest.fn();
        const page = (mode: 'visible' | 'hidden') => (
          <NativeUIProvider config={{ colorMode: 'light', ...config }}>
            <Activity mode={mode}>
              <ConfettiOverlay visible onComplete={onComplete} />
            </Activity>
          </NativeUIProvider>
        );
        const { rerender } = render(page('visible'));

        rerender(page('hidden'));
        rerender(page('visible'));

        expect(onComplete).toHaveBeenCalledTimes(1);
      });
    });

    describe('WHEN the animation is forced', () => {
      it('THEN the pieces fall anyway', () => {
        const { container } = renderWithTheme(
          <ConfettiOverlay visible forceAnimation particleCount={4} />,
          { config },
        );

        expect(piecesIn(container)).toHaveLength(4);
      });
    });
  });

  describe('GIVEN a page from a server that opens with confetti', () => {
    describe('WHEN React takes the page over', () => {
      it('THEN the markup matches and the pieces fall', () => {
        /* React reports a hydration mismatch only here. */
        const complaints = jest.spyOn(console, 'error').mockImplementation(() => undefined);
        const container = document.createElement('div');
        container.innerHTML = renderToString(burst({ visible: true }));

        render(burst({ visible: true }), { container, hydrate: true });

        expect(complaints).not.toHaveBeenCalled();
        expect(piecesIn(container)).toHaveLength(3);
      });
    });
  });

  describe('GIVEN an overlay with no time to play', () => {
    describe('WHEN it turns visible', () => {
      it('THEN nothing is shown and completion is reported at once', () => {
        const onComplete = jest.fn();
        const { container } = render(burst({ visible: true, duration: 0, onComplete }));

        expect(container.firstChild).toBeNull();
        expect(onComplete).toHaveBeenCalledTimes(1);
      });
    });

    describe('WHEN it gets time to play later, while it is still visible', () => {
      it('THEN no burst starts, because `visible` did not turn on', () => {
        const { container, rerender } = render(burst({ visible: true, duration: 0 }));

        rerender(burst({ visible: true, duration: 1000 }));

        expect(container.firstChild).toBeNull();
      });
    });
  });

  describe('GIVEN an overlay that is not visible yet', () => {
    describe('WHEN `visible` turns on', () => {
      it('THEN the pieces fall for the whole duration', () => {
        const onComplete = jest.fn();
        const { container, rerender } = render(burst({ visible: false, onComplete }));

        rerender(burst({ visible: true, onComplete }));
        act(() => {
          jest.advanceTimersByTime(999);
        });

        expect(piecesIn(container)).toHaveLength(3);
        expect(onComplete).not.toHaveBeenCalled();
      });
    });
  });

  describe('GIVEN a burst that is still playing', () => {
    describe('WHEN the app turns `visible` off before the end', () => {
      it('THEN the burst finishes, reports completion and leaves the screen', () => {
        const onComplete = jest.fn();
        const { container, rerender } = render(burst({ visible: true, onComplete }));

        rerender(burst({ visible: false, onComplete }));
        act(() => {
          jest.advanceTimersByTime(1000);
        });

        expect(container.firstChild).toBeNull();
        expect(onComplete).toHaveBeenCalledTimes(1);
      });
    });

    describe('WHEN `visible` turns off and on again before the end', () => {
      it('THEN a new burst takes over and completion is reported once, at its end', () => {
        const onComplete = jest.fn();
        const { container, rerender } = render(burst({ visible: true, onComplete }));
        const [firstPiece] = piecesIn(container);

        act(() => {
          jest.advanceTimersByTime(600);
        });
        rerender(burst({ visible: false, onComplete }));
        rerender(burst({ visible: true, onComplete }));
        act(() => {
          jest.advanceTimersByTime(999);
        });
        const callsBeforeTheEnd = onComplete.mock.calls.length;

        expect(firstPiece).not.toBeInTheDocument();
        expect(callsBeforeTheEnd).toBe(0);

        act(() => {
          jest.advanceTimersByTime(1);
        });

        expect(container.firstChild).toBeNull();
        expect(onComplete).toHaveBeenCalledTimes(1);
      });
    });

    describe('WHEN the app shortens the duration', () => {
      it('THEN the burst still plays for the time it started with', () => {
        const { container, rerender } = render(burst({ visible: true }));

        rerender(burst({ visible: true, duration: 0 }));
        act(() => {
          jest.advanceTimersByTime(999);
        });

        expect(piecesIn(container)).toHaveLength(3);
      });
    });

    describe('WHEN the screen unmounts', () => {
      it('THEN completion is not reported to a screen that is gone', () => {
        const onComplete = jest.fn();
        const { unmount } = render(burst({ visible: true, onComplete }));

        unmount();
        act(() => {
          jest.advanceTimersByTime(1000);
        });

        expect(onComplete).not.toHaveBeenCalled();
      });
    });
  });
});

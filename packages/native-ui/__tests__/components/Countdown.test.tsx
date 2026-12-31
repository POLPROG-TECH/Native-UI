import { Activity, useLayoutEffect, useState } from 'react';
import { act, render, screen } from '@testing-library/react';
import { Countdown } from '../../src/components/Countdown';
import { NativeUIProvider } from '../../src/theme';
import { renderWithTheme } from '../test-utils';

describe('Countdown', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date('2030-01-01T00:00:00Z'));
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  describe('GIVEN a deadline 90 seconds in the future', () => {
    describe('WHEN the component is rendered', () => {
      it('THEN the default auto-format produces "1m 30s"', () => {
        const target = Date.now() + 90_000;

        renderWithTheme(<Countdown to={target} />);

        expect(screen.getByText('1m 30s')).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a deadline 2 hours and 5 minutes in the future', () => {
    describe('WHEN the component is rendered with the default format', () => {
      it('THEN the default auto-format produces "2h 05m"', () => {
        const target = Date.now() + (2 * 3600 + 5 * 60) * 1000;

        renderWithTheme(<Countdown to={target} />);

        expect(screen.getByText('2h 05m')).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a 1-hour-2-minute-3-second deadline and the hms format', () => {
    describe('WHEN the component is rendered', () => {
      it('THEN the output includes hours, minutes, and seconds', () => {
        const target = Date.now() + (3600 + 2 * 60 + 3) * 1000;

        renderWithTheme(<Countdown to={target} format="hms" />);

        expect(screen.getByText('1h 02m 03s')).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a 2-hour-30-minute deadline and the hm format', () => {
    describe('WHEN the component is rendered', () => {
      it('THEN the output includes hours and minutes', () => {
        const target = Date.now() + (2 * 3600 + 30 * 60) * 1000;

        renderWithTheme(<Countdown to={target} format="hm" />);

        expect(screen.getByText('2h 30m')).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a 5-minute-15-second deadline and the ms format', () => {
    describe('WHEN the component is rendered', () => {
      it('THEN the output includes minutes and seconds', () => {
        const target = Date.now() + (5 * 60 + 15) * 1000;

        renderWithTheme(<Countdown to={target} format="ms" />);

        expect(screen.getByText('5m 15s')).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a deadline 1 second in the past', () => {
    describe('WHEN the component is rendered', () => {
      it('THEN the expired label is rendered', () => {
        const target = Date.now() - 1000;

        renderWithTheme(<Countdown to={target} expiredLabel="Done" />);

        expect(screen.getByText('Done')).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a 2-second deadline and a mocked onExpire callback', () => {
    describe('WHEN enough time passes for the deadline to pass', () => {
      it('THEN onExpire is invoked exactly once', () => {
        const target = Date.now() + 2000;
        const onExpire = jest.fn();
        renderWithTheme(<Countdown to={target} tickMs={1000} onExpire={onExpire} />);

        act(() => {
          jest.advanceTimersByTime(3000);
        });

        expect(onExpire).toHaveBeenCalledTimes(1);
      });
    });
  });

  describe('GIVEN a 1-minute deadline and a renderLabel that prefixes "Ends in "', () => {
    describe('WHEN the component is rendered', () => {
      it('THEN the output is wrapped with the transform', () => {
        const target = Date.now() + 60_000;

        renderWithTheme(<Countdown to={target} renderLabel={(s) => `Ends in ${s}`} />);

        expect(screen.getByText('Ends in 1m 00s')).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a deadline expressed as an ISO string 30 seconds in the future', () => {
    describe('WHEN the component is rendered', () => {
      it('THEN the formatted output matches the string input', () => {
        const target = new Date(Date.now() + 30_000).toISOString();

        renderWithTheme(<Countdown to={target} format="ms" />);

        expect(screen.getByText('0m 30s')).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a deadline expressed as a Date instance 45 seconds in the future', () => {
    describe('WHEN the component is rendered', () => {
      it('THEN the formatted output matches the date input', () => {
        const target = new Date(Date.now() + 45_000);

        renderWithTheme(<Countdown to={target} format="ms" />);

        expect(screen.getByText('0m 45s')).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a running countdown with a 2-second deadline', () => {
    describe('WHEN the deadline is crossed', () => {
      it('THEN no timer is left running', () => {
        renderWithTheme(<Countdown to={Date.now() + 2000} tickMs={1000} />);
        const running = jest.getTimerCount();

        act(() => {
          jest.advanceTimersByTime(2500);
        });

        expect(running).toBe(1);
        expect(jest.getTimerCount()).toBe(0);
      });
    });
  });

  describe('GIVEN a countdown that refreshes every 30 seconds', () => {
    const screenWith = (to: number) => (
      <NativeUIProvider config={{ colorMode: 'light' }}>
        <Countdown to={to} tickMs={30_000} />
      </NativeUIProvider>
    );

    describe('WHEN its parent renders again between two refreshes', () => {
      it('THEN the label waits for the next refresh', () => {
        const deadline = Date.now() + 90_000;
        const { rerender } = render(screenWith(deadline));

        jest.setSystemTime(Date.now() + 10_000);
        rerender(screenWith(deadline));

        expect(screen.getByText('1m 30s')).toBeInTheDocument();
      });
    });

    describe('WHEN it gets another target between two refreshes', () => {
      it('THEN the new target is counted from the present', () => {
        const { rerender } = render(screenWith(Date.now() + 90_000));

        jest.setSystemTime(Date.now() + 10_000);
        rerender(screenWith(Date.now() + 60_000));

        expect(screen.getByText('1m 00s')).toBeInTheDocument();
      });
    });

    describe('WHEN the deadline falls between two refreshes', () => {
      it('THEN onExpire fires at the deadline, not at the next refresh', () => {
        const onExpire = jest.fn();
        renderWithTheme(<Countdown to={Date.now() + 40_000} tickMs={30_000} onExpire={onExpire} />);

        act(() => {
          jest.advanceTimersByTime(39_999);
        });
        const callsBefore = onExpire.mock.calls.length;
        act(() => {
          jest.advanceTimersByTime(1);
        });

        expect(callsBefore).toBe(0);
        expect(onExpire).toHaveBeenCalledTimes(1);
      });
    });
  });

  describe.each([
    ['between two seconds', 5500],
    ['on a whole second', 5000],
  ])('GIVEN a countdown that starts %s', (_name, msLeft) => {
    describe('WHEN some of its timers fire late and others exactly on time', () => {
      it('THEN every second shows once', () => {
        const LATENESS_MS = [5, 0, 5, 0];
        const { container } = renderWithTheme(<Countdown to={Date.now() + msLeft} />);

        const shown = LATENESS_MS.map((late) => {
          jest.setSystemTime(Date.now() + late);
          act(() => {
            jest.advanceTimersToNextTimer();
          });

          return container.textContent;
        });

        expect(shown).toEqual(['0m 04s', '0m 03s', '0m 02s', '0m 01s']);
      });
    });
  });

  describe('GIVEN a countdown on a page that React keeps hidden', () => {
    const MINUTE_MS = 60_000;
    const page = (mode: 'visible' | 'hidden', to: number, onExpire?: () => void) => (
      <NativeUIProvider config={{ colorMode: 'light' }}>
        <Activity mode={mode}>
          <Countdown to={to} expiredLabel="Closed" onExpire={onExpire} />
        </Activity>
      </NativeUIProvider>
    );

    describe('WHEN the page comes back before the deadline', () => {
      it('THEN the label is right at once, not after the next tick', () => {
        const deadline = Date.now() + 10 * MINUTE_MS;
        const { rerender } = render(page('visible', deadline));
        rerender(page('hidden', deadline));

        jest.setSystemTime(Date.now() + 4 * MINUTE_MS);
        rerender(page('visible', deadline));

        expect(screen.getByText('6m 00s')).toBeInTheDocument();
      });
    });

    describe('WHEN the page comes back after the deadline', () => {
      it('THEN the countdown expires at once', () => {
        const onExpire = jest.fn();
        const deadline = Date.now() + MINUTE_MS;
        const { rerender } = render(page('visible', deadline, onExpire));
        rerender(page('hidden', deadline, onExpire));

        jest.setSystemTime(Date.now() + 2 * MINUTE_MS);
        rerender(page('visible', deadline, onExpire));

        expect(screen.getByText('Closed')).toBeInTheDocument();
        expect(onExpire).toHaveBeenCalledTimes(1);
      });
    });
  });

  describe('GIVEN a countdown that refreshes every minute', () => {
    describe('WHEN it starts to refresh every second', () => {
      it('THEN the label is right at once, not after the first second', () => {
        const deadline = Date.now() + 90_000;
        const screenWith = (tickMs: number) => (
          <NativeUIProvider config={{ colorMode: 'light' }}>
            <Countdown to={deadline} tickMs={tickMs} />
          </NativeUIProvider>
        );
        const { rerender } = render(screenWith(60_000));

        jest.setSystemTime(Date.now() + 20_000);
        rerender(screenWith(1000));

        expect(screen.getByText('1m 10s')).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a deadline a few milliseconds away', () => {
    describe('WHEN it passes after the first render but before the timer starts', () => {
      it('THEN the countdown still expires', () => {
        const onExpire = jest.fn();

        function SlowSibling() {
          useLayoutEffect(() => {
            jest.setSystemTime(Date.now() + 10);
          }, []);

          return null;
        }

        renderWithTheme(
          <>
            <SlowSibling />
            <Countdown to={Date.now() + 5} expiredLabel="Closed" onExpire={onExpire} />
          </>,
        );
        act(() => {
          jest.runOnlyPendingTimers();
        });

        expect(screen.getByText('Closed')).toBeInTheDocument();
        expect(onExpire).toHaveBeenCalledTimes(1);
      });
    });
  });

  describe('GIVEN a target that is not a date', () => {
    describe.each([['not a date'], [Number.NaN], [new Date(Number.NaN)]])(
      'WHEN %p is passed',
      (to) => {
        it('THEN the expired state shows, nothing ticks and onExpire stays silent', () => {
          const onExpire = jest.fn();

          renderWithTheme(<Countdown to={to} expiredLabel="Closed" onExpire={onExpire} />);

          expect(screen.getByText('Closed')).toBeInTheDocument();
          expect(jest.getTimerCount()).toBe(0);
          expect(onExpire).not.toHaveBeenCalled();
        });
      },
    );
  });

  describe('GIVEN an expired countdown', () => {
    describe('WHEN it gets another target that has also passed', () => {
      it('THEN onExpire stays silent, because nothing ran out', () => {
        const onExpire = jest.fn();
        const { rerender } = renderWithTheme(
          <Countdown to={Date.now() - 2000} onExpire={onExpire} />,
        );

        rerender(
          <NativeUIProvider config={{ colorMode: 'light' }}>
            <Countdown to={Date.now() - 1000} onExpire={onExpire} />
          </NativeUIProvider>,
        );

        expect(onExpire).toHaveBeenCalledTimes(1);
      });
    });

    describe('WHEN its target is worked out in render and onExpire renders again', () => {
      it('THEN onExpire still fires once', () => {
        /* A loop has to end for the test to fail instead of hanging. */
        const RENDER_LIMIT = 20;
        let now = Date.now();
        const clock = jest.spyOn(Date, 'now').mockImplementation(() => (now += 1));
        const onExpire = jest.fn();

        function Screen() {
          const [, setRenders] = useState(0);

          const handleExpire = () => {
            onExpire();
            setRenders((count) => Math.min(count + 1, RENDER_LIMIT));
          };

          return <Countdown to={Date.now() - 5} onExpire={handleExpire} />;
        }

        renderWithTheme(<Screen />);
        clock.mockRestore();

        expect(onExpire).toHaveBeenCalledTimes(1);
      });
    });

    describe('WHEN React StrictMode runs its effects twice', () => {
      it('THEN onExpire fires once', () => {
        const onExpire = jest.fn();

        renderWithTheme(<Countdown to={Date.now() - 2000} onExpire={onExpire} />, {
          reactStrictMode: true,
        });

        expect(onExpire).toHaveBeenCalledTimes(1);
      });
    });
  });
});

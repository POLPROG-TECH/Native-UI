import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { AccessibilityInfo, Platform } from 'react-native';
import { Toast, toast, useToast, type ToastConfig } from '../../src/components/Toast';
import { NativeUIProvider } from '../../src/theme';
import { ensureReadable } from '../../src/tokens/colorUtils';
import { captureTheme, glyphMarkup, renderWithTheme, WITHOUT_MOTION } from '../test-utils';

function ShowOnMount({ config }: { config: ToastConfig }) {
  const { show } = useToast();
  React.useEffect(() => {
    show(config);
  }, [show, config]);

  return <Toast />;
}

function toastCard(message: string) {
  return screen.getByText(message).closest('[aria-live="polite"]');
}

describe('Toast auto-dismiss semantics', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });
  afterEach(() => {
    jest.useRealTimers();
  });

  describe('GIVEN a Toast shown with no explicit duration', () => {
    describe('WHEN the duration of the token elapses', () => {
      it('THEN the toast is removed, and no sooner', () => {
        const { durationMs } = captureTheme().components.toast;
        renderWithTheme(<ShowOnMount config={{ message: 'Saved' }} />, WITHOUT_MOTION);

        act(() => {
          jest.advanceTimersByTime(durationMs - 1);
        });
        expect(screen.getByText('Saved')).toBeInTheDocument();

        act(() => {
          jest.advanceTimersByTime(1);
        });
        expect(screen.queryByText('Saved')).not.toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a Toast shown with duration=0 (explicit "sticky" opt-in)', () => {
    describe('WHEN a long time elapses', () => {
      it('THEN the toast is still on screen (no auto-dismiss)', () => {
        renderWithTheme(<ShowOnMount config={{ message: 'Saved', duration: 0 }} />);
        expect(screen.getByText('Saved')).toBeInTheDocument();

        act(() => {
          jest.advanceTimersByTime(60_000);
        });

        expect(screen.getByText('Saved')).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a toast with a semantic variant', () => {
    describe('WHEN it appears', () => {
      it.each([
        { variant: 'warning', glyph: 'alert' },
        { variant: 'error', glyph: 'close' },
        { variant: 'info', glyph: 'info' },
      ] as const)(
        'THEN a $variant toast shows the $glyph glyph in its accent color',
        ({ variant, glyph }) => {
          const { colors, components } = captureTheme();
          const expected = glyphMarkup({
            name: glyph,
            color: ensureReadable(colors[variant], [colors.inverseSurface]),
            size: components.toast.iconSize,
          });

          renderWithTheme(<ShowOnMount config={{ message: 'Synced', variant }} />);

          expect(toastCard('Synced')).toContainHTML(expected);
        },
      );

      it('THEN a success toast shows a check mark in its accent color', () => {
        const { colors } = captureTheme();

        renderWithTheme(<ShowOnMount config={{ message: 'Synced', variant: 'success' }} />);

        const badge = toastCard('Synced')?.firstElementChild;
        const strokes = Array.from(badge?.querySelector('[aria-hidden="true"]')?.children ?? []);
        expect(strokes).toHaveLength(2);
        strokes.forEach((stroke) =>
          expect(stroke).toHaveStyle({
            backgroundColor: ensureReadable(colors.success, [colors.inverseSurface]),
          }),
        );
      });

      it('THEN a toast without a variant shows only its message', () => {
        renderWithTheme(<ShowOnMount config={{ message: 'Synced' }} />);

        expect(toastCard('Synced')?.childElementCount).toBe(1);
      });
    });
  });

  describe('GIVEN a Toast whose action shows the next toast', () => {
    describe('WHEN the action button is pressed', () => {
      it('THEN the next toast stays on screen', () => {
        renderWithTheme(<Toast />, WITHOUT_MOTION);
        act(() => {
          toast.show({
            message: 'Item deleted',
            actionLabel: 'Undo',
            onAction: () => toast.show({ message: 'Item restored' }),
            duration: 0,
          });
        });

        fireEvent.click(screen.getByRole('button', { name: 'Undo' }));

        expect(screen.queryByText('Item deleted')).not.toBeInTheDocument();
        expect(screen.getByText('Item restored')).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a toast shown while the app root is still mounting', () => {
    describe('WHEN React StrictMode mounts the Toast root twice', () => {
      it('THEN the toast is still shown', async () => {
        toast.show({ message: 'Welcome back', duration: 0 });

        renderWithTheme(<Toast />, { reactStrictMode: true });
        await act(async () => {});

        expect(screen.getByText('Welcome back')).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a sticky Toast with an action button and onAction spy', () => {
    describe('WHEN the action button is pressed', () => {
      it('THEN onAction is invoked and the toast is dismissed', () => {
        const onAction = jest.fn();
        renderWithTheme(
          <ShowOnMount config={{ message: 'Undo?', actionLabel: 'Undo', onAction, duration: 0 }} />,
          WITHOUT_MOTION,
        );

        fireEvent.click(screen.getByRole('button', { name: 'Undo' }));

        expect(onAction).toHaveBeenCalledTimes(1);
        expect(screen.queryByText('Undo?')).not.toBeInTheDocument();
      });
    });
  });
});

describe('Toast accessibility', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });
  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
    Platform.OS = 'ios';
  });

  async function flushScreenReaderQuery() {
    await act(async () => {
      await Promise.resolve();
    });
  }

  describe('GIVEN a toast with an action', () => {
    describe('WHEN the accessibility tree is queried', () => {
      it('THEN the action is its own focusable button and the message is not swallowed into a container-level label', () => {
        renderWithTheme(
          <ShowOnMount config={{ message: 'Deleted', actionLabel: 'Undo', duration: 0 }} />,
        );

        const action = screen.getByRole('button', { name: 'Undo' });
        const message = screen.getByText('Deleted');

        expect(action).toBeInTheDocument();
        expect(message.closest('[aria-label="Deleted"]')).toBeNull();
      });
    });
  });

  describe('GIVEN iOS and a spy on the announcement API', () => {
    describe('WHEN a toast appears', () => {
      it('THEN the message is announced once', () => {
        Platform.OS = 'ios';
        const announce = jest.spyOn(AccessibilityInfo, 'announceForAccessibility');

        renderWithTheme(<ShowOnMount config={{ message: 'Saved', duration: 0 }} />);

        expect(announce).toHaveBeenCalledWith('Saved');
        expect(announce).toHaveBeenCalledTimes(1);
      });
    });
  });

  describe('GIVEN iOS and a toast with a second line', () => {
    describe('WHEN it appears', () => {
      it('THEN both lines are shown and announced together', () => {
        Platform.OS = 'ios';
        const announce = jest.spyOn(AccessibilityInfo, 'announceForAccessibility');

        renderWithTheme(
          <ShowOnMount
            config={{ message: 'Report sent', description: 'To 4 people', duration: 0 }}
          />,
        );

        expect(toastCard('Report sent')).toBe(toastCard('To 4 people'));
        expect(announce.mock.calls).toEqual([['Report sent. To 4 people']]);
      });
    });
  });

  describe('GIVEN Android', () => {
    describe('WHEN a toast appears', () => {
      it('THEN no explicit announcement is made (no double speech)', () => {
        Platform.OS = 'android';
        const announce = jest.spyOn(AccessibilityInfo, 'announceForAccessibility');

        renderWithTheme(<ShowOnMount config={{ message: 'Saved', duration: 0 }} />);

        expect(announce).not.toHaveBeenCalled();
      });
    });
  });

  describe('GIVEN iOS and a toast that opts out of announcements', () => {
    describe('WHEN it appears', () => {
      it('THEN nothing is announced', () => {
        Platform.OS = 'ios';
        const announce = jest.spyOn(AccessibilityInfo, 'announceForAccessibility');

        renderWithTheme(
          <ShowOnMount config={{ message: 'Quiet', duration: 0, announce: false }} />,
        );

        expect(announce).not.toHaveBeenCalled();
      });
    });
  });

  describe('GIVEN a running screen reader and a 1 s toast', () => {
    describe('WHEN the nominal duration passes', () => {
      it('THEN the toast is still visible, and it goes after the doubled delay', async () => {
        jest.spyOn(AccessibilityInfo, 'isScreenReaderEnabled').mockResolvedValue(true);
        renderWithTheme(
          <ShowOnMount config={{ message: 'Slow', duration: 1000 }} />,
          WITHOUT_MOTION,
        );
        await flushScreenReaderQuery();

        act(() => {
          jest.advanceTimersByTime(1500);
        });

        expect(screen.getByText('Slow')).toBeInTheDocument();
        act(() => {
          jest.advanceTimersByTime(600);
        });
        expect(screen.queryByText('Slow')).not.toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a browser, which cannot tell whether a screen reader runs', () => {
    describe('WHEN React Native Web reports one for everybody', () => {
      it('THEN a toast with an action still goes after its duration', async () => {
        Platform.OS = 'web';
        jest.spyOn(AccessibilityInfo, 'isScreenReaderEnabled').mockResolvedValue(true);
        renderWithTheme(
          <ShowOnMount config={{ message: 'Removed', actionLabel: 'Undo', duration: 1000 }} />,
          WITHOUT_MOTION,
        );
        await flushScreenReaderQuery();

        act(() => {
          jest.advanceTimersByTime(1000);
        });

        expect(screen.queryByText('Removed')).not.toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a running screen reader and a timed toast with an action', () => {
    describe('WHEN far more than the duration passes', () => {
      it('THEN the toast stays so the action remains reachable', async () => {
        jest.spyOn(AccessibilityInfo, 'isScreenReaderEnabled').mockResolvedValue(true);
        renderWithTheme(
          <ShowOnMount config={{ message: 'Removed', actionLabel: 'Undo', duration: 1000 }} />,
        );
        await flushScreenReaderQuery();

        act(() => {
          jest.advanceTimersByTime(60_000);
        });

        expect(screen.getByText('Removed')).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a provider overriding the toast duration token', () => {
    describe('WHEN the token duration passes', () => {
      it('THEN the toast is gone', () => {
        render(
          <NativeUIProvider
            config={{ ...WITHOUT_MOTION.config, components: { toast: { durationMs: 500 } } }}
          >
            <ShowOnMount config={{ message: 'Quick' }} />
          </NativeUIProvider>,
        );

        act(() => {
          jest.advanceTimersByTime(501);
        });

        expect(screen.queryByText('Quick')).not.toBeInTheDocument();
      });
    });
  });
});

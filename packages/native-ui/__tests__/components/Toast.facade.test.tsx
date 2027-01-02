import { act, screen } from '@testing-library/react';
import { Toast, toast, useToast } from '../../src/components/Toast';
import { ensureReadable } from '../../src/tokens/colorUtils';
import { captureTheme, renderHook, renderWithTheme } from '../test-utils';

const MESSAGES = {
  loading: 'Uploading',
  success: (name: string) => `${name} is ready`,
  error: (reason: unknown) => `Upload failed: ${reason instanceof Error ? reason.message : ''}`,
};

function createDeferred<T>() {
  let resolve: (value: T) => void = () => {};

  let reject: (reason: Error) => void = () => {};

  const promise = new Promise<T>((onResolve, onReject) => {
    resolve = onResolve;
    reject = onReject;
  });

  return { promise, resolve, reject };
}

function accentOf(variant: 'success' | 'error'): string {
  const { colors } = captureTheme();

  return ensureReadable(colors[variant], [colors.inverseSurface]);
}

/** Whether anything in the card is painted in the accent of the variant. */
function expectLookOf(variant: 'success' | 'error', card: Element | null) {
  const painted = Array.from(card?.querySelectorAll('[aria-hidden="true"] *') ?? []);

  expect(painted).not.toHaveLength(0);
  painted.forEach((stroke) => expect(stroke).toHaveStyle({ backgroundColor: accentOf(variant) }));
}

function cardOf(message: string) {
  return screen.getByText(message).closest('[aria-live="polite"]');
}

describe('toast singleton facade', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  function finishExit() {
    const { exitDurationMs } = captureTheme().components.toast;

    act(() => jest.advanceTimersByTime(exitDurationMs));
  }

  describe('GIVEN a mounted <Toast /> root', () => {
    beforeEach(() => {
      renderWithTheme(<Toast />);
    });

    describe('WHEN code outside React shows a toast and hides it again', () => {
      it('THEN the toast appears, and is gone after its way out', () => {
        act(() => {
          toast.show({ message: 'Uploading', duration: 0 });
        });

        expect(screen.getByText('Uploading')).toBeInTheDocument();

        act(() => toast.hide());

        expect(screen.getByText('Uploading')).toBeInTheDocument();
        finishExit();
        expect(screen.queryByText('Uploading')).not.toBeInTheDocument();
      });
    });

    describe('WHEN one of two toasts is dismissed by its id', () => {
      it('THEN the other one stays', () => {
        let first = '';
        act(() => {
          first = toast.info('First');
          toast.info('Second');
        });

        act(() => toast.dismiss(first));
        finishExit();

        expect(screen.queryByText('First')).not.toBeInTheDocument();
        expect(screen.getByText('Second')).toBeInTheDocument();
      });
    });

    describe('WHEN a toast is shown through a shortcut', () => {
      it.each(['success', 'error'] as const)('THEN it has that look (%s)', (variant) => {
        act(() => {
          toast[variant]('Done');
        });

        expectLookOf(variant, cardOf('Done'));
      });

      it('THEN its options are kept', () => {
        act(() => {
          toast.warning('Storage is full', { actionLabel: 'Clean up' });
        });

        expect(screen.getByRole('button', { name: 'Clean up' })).toBeInTheDocument();
      });
    });

    describe('WHEN it follows work that succeeds', () => {
      it('THEN the same card turns from a spinner into the result and then goes', async () => {
        const work = createDeferred<string>();
        const { durationMs } = captureTheme().components.toast;
        act(() => {
          void toast.promise(work.promise, MESSAGES);
        });
        const card = cardOf('Uploading');

        act(() => jest.advanceTimersByTime(60_000));

        expect(screen.getByTestId('activity-indicator')).toBeInTheDocument();

        await act(async () => work.resolve('report.pdf'));

        expect(cardOf('report.pdf is ready')).toBe(card);
        expectLookOf('success', card);
        expect(screen.queryByTestId('activity-indicator')).not.toBeInTheDocument();

        act(() => jest.advanceTimersByTime(durationMs));
        finishExit();

        expect(screen.queryByText('report.pdf is ready')).not.toBeInTheDocument();
      });
    });

    describe('WHEN it follows two works at the same time and another toast appears', () => {
      it('THEN each work keeps its card until it is done', async () => {
        const first = createDeferred<string>();
        const second = createDeferred<string>();
        act(() => {
          void toast.promise(first.promise, { ...MESSAGES, loading: 'First' });
          void toast.promise(second.promise, { ...MESSAGES, loading: 'Second' });
          toast.success('Saved');
        });
        finishExit();
        const cards = [cardOf('First'), cardOf('Second')];

        await act(async () => second.resolve('second.pdf'));
        await act(async () => first.resolve('first.pdf'));

        expect([cardOf('first.pdf is ready'), cardOf('second.pdf is ready')]).toEqual(cards);
      });
    });

    describe('WHEN it follows work that fails', () => {
      it('THEN the card tells the reason and the caller still gets the error', async () => {
        const work = createDeferred<string>();
        const reason = new Error('no connection');
        let returned: Promise<string> = Promise.resolve('');
        act(() => {
          returned = toast.promise(work.promise, MESSAGES);
        });
        const outcome = expect(returned).rejects.toBe(reason);

        await act(async () => work.reject(reason));

        await outcome;
        expectLookOf('error', cardOf('Upload failed: no connection'));
      });
    });

    describe('WHEN the messages of the work are plain text', () => {
      it('THEN they are shown as they are', async () => {
        await act(async () => {
          await toast.promise(Promise.resolve(1), {
            loading: 'Saving',
            success: 'Saved',
            error: 'Not saved',
          });
        });

        expect(screen.getByText('Saved')).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a component', () => {
    describe('WHEN it takes the functions from useToast', () => {
      it('THEN they are the ones of the facade, the same in every render', () => {
        const { result, rerender } = renderHook(() => useToast());
        const first = result.current;

        rerender();

        expect(result.current).toBe(first);
        expect(result.current).toBe(toast);
      });
    });
  });
});

import { act, createEvent, fireEvent, screen } from '@testing-library/react';
import { AppState, Platform } from 'react-native';
import { Toast, toast, type ToastConfig } from '../../src/components/Toast';
import type { ToastProps } from '../../src/components/Toast';
import { captureResponder } from '../shared/panResponder';
import { captureTheme, defined, renderWithTheme, WITHOUT_MOTION } from '../test-utils';

const DURATION_MS = 1000;
const LONG_MS = 60_000;

function show(...configs: ToastConfig[]) {
  act(() => {
    configs.forEach((config) => toast.show(config));
  });
}

function wait(ms: number) {
  act(() => jest.advanceTimersByTime(ms));
}

function renderToasts(props: ToastProps = {}) {
  renderWithTheme(<Toast defaultDuration={DURATION_MS} {...props} />, WITHOUT_MOTION);
}

function cardOf(message: string): HTMLElement {
  return defined(screen.getByText(message).closest<HTMLElement>('[aria-live="polite"]'));
}

function stackOf(message: string): HTMLElement {
  return defined(cardOf(message).parentElement);
}

function isReachable(message: string): boolean {
  return cardOf(message).getAttribute('aria-hidden') !== 'true';
}

/* jsdom has no `PointerEvent` and would drop the type of the pointer. */
function movePointer(
  target: HTMLElement,
  eventName: 'pointerOver' | 'pointerOut',
  pointerType: 'mouse' | 'touch',
) {
  const event = createEvent[eventName](target);

  Object.defineProperty(event, 'pointerType', { value: pointerType });
  fireEvent(target, event);
}

function changeAppState(state: 'active' | 'background') {
  const mock: unknown = Reflect.get(AppState, 'changeTo');

  if (typeof mock !== 'function') {
    throw new Error('AppState is expected to be mocked');
  }

  act(() => {
    mock(state);
  });
}

describe('Toast stack', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    act(() => toast.hide());
    jest.useRealTimers();
    jest.restoreAllMocks();
    Platform.OS = 'ios';
  });

  describe('GIVEN more toasts than the stack shows', () => {
    describe('WHEN they are on screen', () => {
      it('THEN the oldest one waits behind the others, out of reach', () => {
        renderToasts({ maxVisible: 2 });

        show({ message: 'One' }, { message: 'Two' }, { message: 'Three' });

        expect(['One', 'Two', 'Three'].map(isReachable)).toEqual([false, true, true]);
      });

      it('THEN the action of a hidden one cannot be pressed', () => {
        renderToasts({ maxVisible: 1 });

        show({ message: 'One', actionLabel: 'Undo' }, { message: 'Two' });

        expect(screen.getByRole('button', { name: 'Undo', hidden: true })).toHaveAttribute(
          'aria-disabled',
          'true',
        );
      });
    });
  });

  describe('GIVEN toasts for both edges of the screen', () => {
    describe('WHEN they are shown', () => {
      it('THEN each edge has a stack of its own', () => {
        renderToasts({ offset: 0 });
        const { minEdgeInset } = captureTheme().components.toast;

        show({ message: 'Below' }, { message: 'Above', position: 'top' });

        expect(stackOf('Below')).toHaveStyle({ bottom: `${minEdgeInset}px` });
        expect(stackOf('Above')).toHaveStyle({ top: `${minEdgeInset}px` });
      });
    });
  });

  describe('GIVEN a toast without an end', () => {
    describe('WHEN a newer one appears', () => {
      it('THEN the endless one gives way, as nothing else would ever take it away', () => {
        renderToasts();

        show({ message: 'Endless', duration: 0 });
        show({ message: 'Newer' });

        expect(screen.queryByText('Endless')).not.toBeInTheDocument();
        expect(screen.getByText('Newer')).toBeInTheDocument();
      });

      it('THEN one with an id stays, because the app takes it away itself', () => {
        renderToasts();

        show({ id: 'upload', message: 'Uploading', duration: 0 });
        show({ message: 'Newer' });

        expect(screen.getByText('Uploading')).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a mouse over the stack', () => {
    beforeEach(() => {
      Platform.OS = 'web';
      renderToasts();
      show({ message: 'Read me' });
      movePointer(stackOf('Read me'), 'pointerOver', 'mouse');
    });

    describe('WHEN much more than the duration passes', () => {
      it('THEN the toast stays, and goes after the time it had left once the mouse leaves', () => {
        wait(LONG_MS);

        expect(screen.getByText('Read me')).toBeInTheDocument();

        movePointer(stackOf('Read me'), 'pointerOut', 'mouse');
        wait(DURATION_MS);

        expect(screen.queryByText('Read me')).not.toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a finger, which a browser also reports as a pointer', () => {
    describe('WHEN it passes over the stack', () => {
      it('THEN the time goes on', () => {
        renderToasts();
        show({ message: 'Touched' });

        movePointer(stackOf('Touched'), 'pointerOver', 'touch');
        wait(DURATION_MS);

        expect(screen.queryByText('Touched')).not.toBeInTheDocument();
      });
    });
  });

  describe('GIVEN the action of a toast with keyboard focus', () => {
    describe('WHEN much more than the duration passes', () => {
      it('THEN the toast stays until the focus moves on', () => {
        renderToasts();
        show({ message: 'Deleted', actionLabel: 'Undo' });
        const action = screen.getByRole('button', { name: 'Undo' });

        fireEvent.focus(action);
        wait(LONG_MS);

        expect(screen.getByText('Deleted')).toBeInTheDocument();

        fireEvent.blur(action);
        wait(DURATION_MS);

        expect(screen.queryByText('Deleted')).not.toBeInTheDocument();
      });
    });
  });

  describe('GIVEN an action with keyboard focus that shows its own toast again', () => {
    describe('WHEN the new toast has no action to hold the focus', () => {
      it('THEN it goes after its time', () => {
        renderToasts();
        show({
          id: 'upload',
          message: 'Upload failed',
          actionLabel: 'Retry',
          onAction: () => toast.show({ id: 'upload', message: 'Uploaded' }),
        });
        const action = screen.getByRole('button', { name: 'Retry' });

        fireEvent.focus(action);
        fireEvent.click(action);

        expect(screen.getByText('Uploaded')).toBeInTheDocument();

        wait(DURATION_MS);

        expect(screen.queryByText('Uploaded')).not.toBeInTheDocument();
      });
    });
  });

  describe('GIVEN an app in the background', () => {
    describe('WHEN much more than the duration passes', () => {
      it('THEN the toast waits until the user is back', () => {
        renderToasts();
        show({ message: 'Unseen' });

        changeAppState('background');
        wait(LONG_MS);

        expect(screen.getByText('Unseen')).toBeInTheDocument();

        changeAppState('active');
        wait(DURATION_MS);

        expect(screen.queryByText('Unseen')).not.toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a toast that changes while its time runs', () => {
    describe('WHEN it gets new content', () => {
      it('THEN its time starts again', () => {
        renderToasts();
        show({ id: 'draft', message: 'Saved at 9:00' });
        wait(DURATION_MS - 1);

        show({ id: 'draft', message: 'Saved at 9:01' });
        wait(DURATION_MS - 1);

        expect(screen.getByText('Saved at 9:01')).toBeInTheDocument();

        wait(1);

        expect(screen.queryByText('Saved at 9:01')).not.toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a finger on a toast', () => {
    describe('WHEN it swipes the toast towards the edge', () => {
      it('THEN the toast goes', () => {
        const { fire } = captureResponder();
        renderToasts();
        show({ message: 'Swiped', duration: 0 });

        act(() => {
          fire('onPanResponderGrant');
          fire('onPanResponderRelease', { dy: 80 });
        });

        expect(screen.queryByText('Swiped')).not.toBeInTheDocument();
      });

      it('THEN a toast that has to stay stays', () => {
        const { fire } = captureResponder();
        renderToasts();
        show({ message: 'Important', duration: 0, dismissible: false });

        act(() => {
          fire('onPanResponderGrant');
          fire('onPanResponderRelease', { dy: 80 });
        });

        expect(screen.getByText('Important')).toBeInTheDocument();
      });
    });

    describe('WHEN it holds the toast for long', () => {
      it('THEN the toast stays until the finger lifts and the time is over', () => {
        const { fire } = captureResponder();
        renderToasts();
        show({ message: 'Held' });

        act(() => void fire('onPanResponderGrant'));
        wait(LONG_MS);

        expect(screen.getByText('Held')).toBeInTheDocument();

        act(() => void fire('onPanResponderTerminate'));
        wait(DURATION_MS);

        expect(screen.queryByText('Held')).not.toBeInTheDocument();
      });
    });

    describe('WHEN the app takes the held toast away and later shows it again', () => {
      it('THEN the new one goes after its time', () => {
        const { fire } = captureResponder();
        renderToasts();
        show({ id: 'draft', message: 'Draft', duration: 0 }, { id: 'sync', message: 'Syncing' });
        act(() => void fire('onPanResponderGrant'));

        act(() => toast.dismiss('sync'));
        show({ id: 'sync', message: 'Synced' });
        wait(DURATION_MS);

        expect(screen.queryByText('Synced')).not.toBeInTheDocument();
      });
    });

    describe('WHEN it taps a stack of several', () => {
      it('THEN the stack opens for a while and the toasts wait', () => {
        const { fire } = captureResponder();
        const { expandedDurationMs } = captureTheme().components.toast;
        renderToasts();
        show({ message: 'One' }, { message: 'Two' });

        act(() => {
          fire('onPanResponderGrant');
          fire('onPanResponderRelease');
        });
        wait(expandedDurationMs - 1);

        expect(screen.getByText('One')).toBeInTheDocument();

        wait(1);
        wait(DURATION_MS);

        expect(screen.queryByText('One')).not.toBeInTheDocument();
      });

      it('THEN a second tap closes it early', () => {
        const { fire } = captureResponder();
        const tap = () =>
          act(() => {
            fire('onPanResponderGrant');
            fire('onPanResponderRelease');
          });
        renderToasts();
        show({ message: 'One' }, { message: 'Two' });

        tap();
        tap();
        wait(DURATION_MS);

        expect(screen.queryByText('One')).not.toBeInTheDocument();
      });
    });
  });
});

import type { ComponentProps } from 'react';
import { Platform } from 'react-native';
import { act, fireEvent, screen } from '@testing-library/react';
import { Tooltip } from '../../src/components/Tooltip';
import { Text } from '../../src/primitives/Text';
import { captureTheme, renderWithTheme } from '../test-utils';

const HINT = 'Copy link';
const LONG_PRESS_MS = 400;
const MINUTE_MS = 60_000;

function renderTooltip(props: Partial<ComponentProps<typeof Tooltip>> = {}) {
  renderWithTheme(
    <Tooltip content={HINT} testID="tip" longPressDelayMs={LONG_PRESS_MS} {...props}>
      <Text>Trigger</Text>
    </Tooltip>,
  );

  return screen.getByTestId('tip');
}

function hover(wrapper: HTMLElement) {
  const { hoverDelayMs } = captureTheme().components.tooltip;

  fireEvent.pointerEnter(wrapper);
  act(() => jest.advanceTimersByTime(hoverDelayMs));
}

function focus(wrapper: HTMLElement) {
  fireEvent.focus(wrapper);
  act(() => jest.advanceTimersByTime(0));
}

/** The bubble fades out first. */
function expectBubbleToLeave() {
  const { exitDurationMs } = captureTheme().components.tooltip;

  act(() => jest.advanceTimersByTime(exitDurationMs));

  expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
}

function getAnchor() {
  return screen.getByRole('tooltip').closest('[style*="position: absolute"]');
}

/** A tooltip of an earlier test must not make this one show at once. */
let testStartsAt = 0;

describe('Tooltip', () => {
  beforeEach(() => {
    testStartsAt += MINUTE_MS;
    jest.useFakeTimers({ now: testStartsAt });
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  describe('GIVEN a tooltip around a trigger', () => {
    describe('WHEN nothing has happened yet', () => {
      it('THEN the bubble is not rendered', () => {
        renderTooltip();

        expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
      });
    });

    describe('WHEN a pointer enters and then leaves the trigger', () => {
      it('THEN the bubble shows the hint and hides again', () => {
        const wrapper = renderTooltip();

        hover(wrapper);

        expect(screen.getByRole('tooltip')).toHaveTextContent(HINT);

        fireEvent.pointerLeave(wrapper);

        expectBubbleToLeave();
      });
    });

    describe('WHEN a pointer only passes over the trigger', () => {
      it('THEN the bubble never appears', () => {
        const wrapper = renderTooltip();
        const { hoverDelayMs } = captureTheme().components.tooltip;

        fireEvent.pointerEnter(wrapper);
        act(() => jest.advanceTimersByTime(hoverDelayMs - 1));
        fireEvent.pointerLeave(wrapper);
        act(() => jest.advanceTimersByTime(hoverDelayMs));

        expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
      });
    });

    describe('WHEN a pointer comes back right after the bubble has left', () => {
      it('THEN the bubble does not make it wait again', () => {
        const wrapper = renderTooltip();

        hover(wrapper);
        fireEvent.pointerLeave(wrapper);
        expectBubbleToLeave();
        fireEvent.pointerEnter(wrapper);
        act(() => jest.advanceTimersByTime(0));

        expect(screen.getByRole('tooltip')).toBeInTheDocument();
      });

      it('THEN a tap still shows nothing, because only a pointer is quick', () => {
        const wrapper = renderTooltip();

        hover(wrapper);
        fireEvent.pointerLeave(wrapper);
        expectBubbleToLeave();
        fireEvent.touchStart(wrapper);
        act(() => jest.advanceTimersByTime(LONG_PRESS_MS - 1));

        expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
      });
    });

    describe('WHEN keyboard focus moves into and out of the trigger', () => {
      it('THEN the bubble follows the focus', () => {
        const wrapper = renderTooltip();

        focus(wrapper);

        expect(screen.getByRole('tooltip')).toBeInTheDocument();

        fireEvent.blur(wrapper);

        expectBubbleToLeave();
      });
    });

    describe('WHEN the trigger is held for the long-press delay', () => {
      it('THEN the bubble appears, and leaves a moment after the finger lifts', () => {
        const wrapper = renderTooltip();
        const { visibleDurationMs } = captureTheme().components.tooltip;

        fireEvent.touchStart(wrapper);
        act(() => jest.advanceTimersByTime(LONG_PRESS_MS));

        expect(screen.getByRole('tooltip')).toBeInTheDocument();

        fireEvent.touchEnd(wrapper);
        act(() => jest.advanceTimersByTime(visibleDurationMs - 1));

        expect(screen.getByRole('tooltip')).toBeInTheDocument();

        act(() => jest.advanceTimersByTime(1));

        expectBubbleToLeave();
      });
    });

    describe('WHEN the trigger is only tapped', () => {
      it('THEN the bubble never appears', () => {
        const wrapper = renderTooltip();

        fireEvent.touchStart(wrapper);
        act(() => jest.advanceTimersByTime(LONG_PRESS_MS - 1));
        fireEvent.touchEnd(wrapper);
        act(() => jest.advanceTimersByTime(LONG_PRESS_MS));

        expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
      });
    });

    describe('WHEN the touch is cancelled by a scroll', () => {
      it('THEN the bubble hides at once', () => {
        const wrapper = renderTooltip();

        fireEvent.touchStart(wrapper);
        act(() => jest.advanceTimersByTime(LONG_PRESS_MS));
        fireEvent.touchCancel(wrapper);

        expectBubbleToLeave();
      });
    });

    describe('WHEN a scroll starts before the long press is over', () => {
      it('THEN the bubble never appears', () => {
        const wrapper = renderTooltip();

        fireEvent.touchStart(wrapper);
        act(() => jest.advanceTimersByTime(LONG_PRESS_MS - 1));
        fireEvent.touchCancel(wrapper);
        act(() => jest.advanceTimersByTime(LONG_PRESS_MS));

        expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
      });
    });

    describe('WHEN focus arrives while the bubble of a long press is about to leave', () => {
      it('THEN the bubble stays for as long as the focus does', () => {
        const wrapper = renderTooltip();
        const { visibleDurationMs } = captureTheme().components.tooltip;

        fireEvent.touchStart(wrapper);
        act(() => jest.advanceTimersByTime(LONG_PRESS_MS));
        fireEvent.touchEnd(wrapper);
        focus(wrapper);
        act(() => jest.advanceTimersByTime(visibleDurationMs));

        expect(screen.getByRole('tooltip')).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a disabled tooltip', () => {
    describe('WHEN a pointer enters the trigger', () => {
      it('THEN the bubble stays hidden', () => {
        const wrapper = renderTooltip({ disabled: true });

        hover(wrapper);

        expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a tooltip the app controls', () => {
    describe('WHEN visible is true without any interaction', () => {
      it('THEN the bubble is shown below the trigger when asked', () => {
        const { offset } = captureTheme().components.tooltip;
        renderTooltip({ visible: true, placement: 'bottom' });

        expect(getAnchor()).toHaveStyle({ top: '100%', marginTop: `${offset}px` });
      });

      it('THEN it spans the trigger from edge to edge, which centers the bubble everywhere', () => {
        renderTooltip({ visible: true });

        expect(getAnchor()).toHaveStyle({ left: '0px', right: '0px' });
      });
    });

    describe('WHEN visible is false while a pointer is over the trigger', () => {
      it('THEN the bubble stays hidden', () => {
        const wrapper = renderTooltip({ visible: false });

        hover(wrapper);

        expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a tooltip waiting for a long press', () => {
    describe('WHEN it unmounts before the delay ends', () => {
      it('THEN the pending timer is cleared', () => {
        const { unmount } = renderWithTheme(
          <Tooltip content={HINT} testID="tip" longPressDelayMs={LONG_PRESS_MS}>
            <Text>Trigger</Text>
          </Tooltip>,
        );

        fireEvent.touchStart(screen.getByTestId('tip'));
        unmount();

        expect(jest.getTimerCount()).toBe(0);
      });
    });
  });

  describe('GIVEN a tooltip shown in a browser', () => {
    const originalOs = Platform.OS;

    afterEach(() => {
      Platform.OS = originalOs;
    });

    describe('WHEN Escape is pressed while the pointer stays on the trigger', () => {
      it('THEN the bubble closes, and other keys leave it alone', () => {
        Platform.OS = 'web';
        const wrapper = renderTooltip();
        hover(wrapper);

        fireEvent.keyDown(document.body, { key: 'Shift' });

        expect(screen.getByRole('tooltip')).toBeInTheDocument();

        fireEvent.keyDown(document.body, { key: 'Escape' });

        expectBubbleToLeave();
      });
    });

    describe('WHEN a mouse or a finger brings the focus', () => {
      it('THEN the bubble stays hidden', () => {
        Platform.OS = 'web';
        const wrapper = renderTooltip();

        fireEvent.pointerDown(wrapper);
        focus(wrapper);

        expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
      });
    });

    describe('WHEN a key brings the focus', () => {
      it('THEN the bubble shows the hint', () => {
        Platform.OS = 'web';
        const wrapper = renderTooltip();

        fireEvent.keyDown(document.body, { key: 'Tab' });
        focus(wrapper);

        expect(screen.getByRole('tooltip')).toHaveTextContent(HINT);
      });
    });
  });
});

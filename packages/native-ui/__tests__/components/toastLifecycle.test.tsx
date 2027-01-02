import type { ToastTokens } from '../../src/tokens/components';
import { resolveDismissDelay } from '../../src/components/toast/toastLifecycle';
import type { ActiveToast } from '../../src/components/toast/types';
import { captureTheme } from '../test-utils';

function readToastTokens(overrides: Partial<ToastTokens> = {}): ToastTokens {
  return { ...captureTheme().components.toast, ...overrides };
}

function activeToast(config: Partial<ActiveToast> = {}): ActiveToast {
  return { id: 'saved', message: 'Saved', hasOwnId: false, isLeaving: false, ...config };
}

describe('resolveDismissDelay', () => {
  describe('GIVEN a toast without its own duration', () => {
    describe('WHEN no screen reader runs', () => {
      it('THEN the default duration is used', () => {
        const tokens = readToastTokens();

        const delay = resolveDismissDelay(activeToast(), {
          defaultDuration: 2500,
          tokens,
          isScreenReaderEnabled: false,
        });

        expect(delay).toBe(2500);
      });
    });
  });

  describe('GIVEN a toast with a non-positive duration', () => {
    describe('WHEN the delay is resolved', () => {
      it('THEN the toast is sticky', () => {
        const tokens = readToastTokens();

        const delay = resolveDismissDelay(activeToast({ duration: 0 }), {
          defaultDuration: 2500,
          tokens,
          isScreenReaderEnabled: false,
        });

        expect(delay).toBeNull();
      });
    });
  });

  describe('GIVEN a plain toast while a screen reader runs', () => {
    describe('WHEN the delay is resolved', () => {
      it('THEN the duration is stretched by the screen-reader multiplier', () => {
        const tokens = readToastTokens({ screenReaderDurationMultiplier: 3 });

        const delay = resolveDismissDelay(activeToast({ duration: 1000 }), {
          defaultDuration: 2500,
          tokens,
          isScreenReaderEnabled: true,
        });

        expect(delay).toBe(3000);
      });
    });
  });

  describe('GIVEN an actionable toast while a screen reader runs', () => {
    describe('WHEN sticky actions are enabled', () => {
      it('THEN the toast stays until dismissed', () => {
        const tokens = readToastTokens({ stickyActionsWithScreenReader: true });
        const toast = activeToast({ actionLabel: 'Undo', duration: 1000 });

        expect(
          resolveDismissDelay(toast, {
            defaultDuration: 2500,
            tokens,
            isScreenReaderEnabled: true,
          }),
        ).toBeNull();
      });
    });
  });
});

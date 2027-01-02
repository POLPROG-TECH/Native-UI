import { useEffect, useSyncExternalStore } from 'react';
import { useScreenReaderEnabled } from '../hooks/useScreenReaderEnabled';
import { useTheme } from '../theme';
import { isWeb } from '../utils/platform';
import { toastApi } from './toast/toastApi';
import type { DismissRules } from './toast/toastLifecycle';
import { ToastStack } from './toast/ToastStack';
import { toastStore } from './toast/toastStore';
import { TOAST_POSITION, type ToastApi, type ToastPosition } from './toast/types';

export type {
  ToastApi,
  ToastConfig,
  ToastId,
  ToastOptions,
  ToastPosition,
  ToastPromiseMessages,
  ToastVariant,
} from './toast/types';

const POSITIONS = Object.values(TOAST_POSITION);

export interface ToastProps {
  /**
   * Offset from the edge of the screen (top or bottom, depending on position).
   * Added on top of safe-area insets.
   * @default theme.components.toast.offset (80, clears tab bars)
   */
  offset?: number;
  /**
   * Optional per-root override for the default `position`. Individual
   * `show()` calls can still override this by passing their own `position`.
   */
  defaultPosition?: ToastPosition;
  /**
   * Auto-dismiss delay for toasts shown without a `duration`.
   * @default theme.components.toast.durationMs (3000)
   */
  defaultDuration?: number;
  /**
   * Toasts shown at the same time. An older one waits out of sight and comes
   * back if it still has time left, so with `1` only the newest one is visible.
   * @default theme.components.toast.maxVisible (3)
   */
  maxVisible?: number;
  /**
   * Shows every toast in full instead of a stack that opens on a tap, under the
   * mouse or with keyboard focus. Always on while VoiceOver or TalkBack runs.
   * @default false
   */
  expanded?: boolean;
  /**
   * Whether a swipe towards the edge of the screen dismisses a toast.
   * @default true
   */
  swipeToDismiss?: boolean;
}

/**
 * Imperative hook for showing and dismissing toasts from any component.
 *
 * @example
 * ```tsx
 * const { show, success } = useToast();
 * success('Item saved');
 * show({ message: 'Item deleted', actionLabel: 'Undo', onAction: restore });
 * ```
 */
export function useToast(): ToastApi {
  return toastApi;
}

/** React Native Web reports a screen reader for everyone, because a browser cannot tell. */
function useNativeScreenReader(): boolean {
  const isEnabled = useScreenReaderEnabled();

  return isEnabled && !isWeb();
}

function useDismissRules(defaultDuration: number | undefined): DismissRules {
  const tokens = useTheme().components.toast;

  return {
    defaultDuration: defaultDuration ?? tokens.durationMs,
    tokens,
    isScreenReaderEnabled: useNativeScreenReader(),
  };
}

/**
 * Toast notification overlay. Place once near the root of your app.
 *
 * New toasts stack in front of older ones. A swipe towards the edge dismisses
 * a toast, a short flick is enough. The time stands still while the user holds,
 * hovers or focuses a toast and while the app is in the background.
 *
 * Screen readers: the message is announced (live region on Android,
 * `announceForAccessibility` on iOS), the action button stays separately
 * focusable, and auto-dismiss is extended while VoiceOver / TalkBack runs.
 *
 * @example
 * ```tsx
 * // In your root layout:
 * <Toast />
 *
 * // Anywhere, also outside of React:
 * toast.success('Saved');
 * toast.promise(upload(), { loading: 'Uploading', success: 'Uploaded', error: 'Try again' });
 * ```
 */
export function Toast(props: ToastProps = {}) {
  const {
    defaultPosition = TOAST_POSITION.bottom,
    expanded = false,
    swipeToDismiss = true,
  } = props;
  const toasts = useSyncExternalStore(
    toastStore.subscribe,
    toastStore.getSnapshot,
    toastStore.getSnapshot,
  );
  const tokens = useTheme().components.toast;
  const rules = useDismissRules(props.defaultDuration);

  useEffect(() => toastStore.registerRoot(), []);

  return POSITIONS.map((position) => {
    const placed = toasts.filter((toast) => (toast.position ?? defaultPosition) === position);

    return placed.length === 0 ? null : (
      <ToastStack
        key={position}
        toasts={placed}
        position={position}
        offset={props.offset ?? tokens.offset}
        maxVisible={props.maxVisible ?? tokens.maxVisible}
        expanded={expanded}
        swipeToDismiss={swipeToDismiss}
        rules={rules}
      />
    );
  });
}

/**
 * Imperative singleton facade usable outside React components (e.g. inside
 * async action handlers, middleware, or utility modules). Requires a `<Toast />`
 * root to be mounted in the component tree.
 *
 * @example
 * import { toast } from '@polprog/native-ui';
 * toast.success('Saved');
 */
export const toast: ToastApi = toastApi;

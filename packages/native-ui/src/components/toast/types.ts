import type { IconSlot } from '../../primitives/iconSlot';

export const TOAST_VARIANT = {
  default: 'default',
  success: 'success',
  warning: 'warning',
  error: 'error',
  info: 'info',
} as const;

export type ToastVariant = (typeof TOAST_VARIANT)[keyof typeof TOAST_VARIANT];

export const TOAST_POSITION = { top: 'top', bottom: 'bottom' } as const;

export type ToastPosition = (typeof TOAST_POSITION)[keyof typeof TOAST_POSITION];

export type ToastId = string;

export interface ToastConfig {
  /**
   * Names the toast. Showing the same id again changes the toast in place
   * instead of adding another one.
   * @default a generated id, returned by `show()`
   */
  id?: ToastId;
  /** The text displayed inside the toast. */
  message: string;
  /** A second, quieter line under the message. */
  description?: string;
  /** Label for an optional action button shown on the right side. */
  actionLabel?: string;
  /** Callback fired when the action button is pressed. */
  onAction?: () => void;
  /**
   * Auto-dismiss duration in milliseconds. Pass `0` (or any non-positive
   * value) to keep the toast until it is dismissed. Without an `id` of its own
   * such a toast also gives way to the next one.
   * @default `Toast.defaultDuration`, else theme.components.toast.durationMs (3000)
   */
  duration?: number;
  /**
   * Accent color for the left border and action label. Overrides the color
   * derived from `variant`.
   */
  accent?: string;
  /**
   * Semantic variant. Applies a themed accent color (and, if `icon` is not
   * provided, a default icon).
   * @default 'default'
   */
  variant?: ToastVariant;
  /**
   * Optional leading icon rendered before the message. Takes precedence over
   * the variant glyph; `null` hides it. Prefer a render function, which
   * receives the toast's accent color and `theme.components.toast.iconSize`:
   * `icon={({ color, size }) => <SystemIcon name="info" color={color} size={size} />}`.
   * Nodes (e.g. a brand logo) render as-is; emoji strings are kept for
   * backwards compatibility.
   */
  icon?: IconSlot;
  /**
   * Placement of the toast on screen.
   * @default 'bottom'
   */
  position?: ToastPosition;
  /**
   * Shows a spinner instead of the icon. Combine it with `duration: 0` and an
   * `id`, or let `toast.promise()` do both.
   * @default false
   */
  loading?: boolean;
  /**
   * Whether a swipe towards the edge of the screen dismisses the toast.
   * @default true
   */
  dismissible?: boolean;
  /**
   * Announce the message to VoiceOver when the toast appears (iOS; Android
   * uses a live region). Set `false` for toasts that only echo something the
   * user just heard.
   * @default true
   */
  announce?: boolean;
}

export type ToastOptions = Omit<ToastConfig, 'message' | 'variant' | 'loading'>;

export interface ToastPromiseMessages<T> {
  loading: string;
  success: string | ((value: T) => string);
  error: string | ((reason: unknown) => string);
}

export interface ToastApi {
  /** Shows a toast and returns its id. */
  show: (config: ToastConfig) => ToastId;
  success: (message: string, options?: ToastOptions) => ToastId;
  error: (message: string, options?: ToastOptions) => ToastId;
  warning: (message: string, options?: ToastOptions) => ToastId;
  info: (message: string, options?: ToastOptions) => ToastId;
  /**
   * Shows a spinner until `work` settles, then turns the same toast into the
   * success or the error message. Returns `work`, so its result can be awaited.
   */
  promise: <T>(
    work: Promise<T>,
    messages: ToastPromiseMessages<T>,
    options?: ToastOptions,
  ) => Promise<T>;
  /** Dismisses one toast. */
  dismiss: (id: ToastId) => void;
  /** Dismisses every toast. */
  hide: () => void;
}

export interface ActiveToast extends ToastConfig {
  readonly id: ToastId;
  /** Whether the app chose the id, so it also decides when the toast goes. */
  readonly hasOwnId: boolean;
  /** Dismissed, but still on its way out. */
  readonly isLeaving: boolean;
}

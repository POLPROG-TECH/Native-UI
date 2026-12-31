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

export interface ToastConfig {
  /** The text displayed inside the toast. */
  message: string;
  /** Label for an optional action button shown on the right side. */
  actionLabel?: string;
  /** Callback fired when the action button is pressed. */
  onAction?: () => void;
  /**
   * Auto-dismiss duration in milliseconds. Pass `0` (or any non-positive
   * value) to keep the toast sticky until `hide()` is called, the action
   * button is pressed, or another toast replaces it.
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
   * Announce the message to VoiceOver when the toast appears (iOS; Android
   * uses a live region). Set `false` for toasts that only echo something the
   * user just heard.
   * @default true
   */
  announce?: boolean;
}

export interface ActiveToast extends ToastConfig {
  readonly id: number;
}

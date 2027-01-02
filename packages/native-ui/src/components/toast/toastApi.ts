import { toastStore } from './toastStore';
import {
  TOAST_VARIANT,
  type ToastApi,
  type ToastOptions,
  type ToastPromiseMessages,
  type ToastVariant,
} from './types';

function showAs(variant: ToastVariant) {
  return (message: string, options?: ToastOptions) =>
    toastStore.show({ ...options, message, variant });
}

function describe<T>(message: string | ((outcome: T) => string), outcome: T): string {
  return typeof message === 'function' ? message(outcome) : message;
}

/**
 * The handlers sit on `work` itself, so a caller that ignores the returned
 * promise gets no "unhandled rejection" for an error the toast already shows.
 * The id keeps the spinner: without one it would give way to the next toast.
 */
function follow<T>(
  work: Promise<T>,
  messages: ToastPromiseMessages<T>,
  options?: ToastOptions,
): Promise<T> {
  const settled = { ...options, id: options?.id ?? toastStore.createId() };

  toastStore.show({ ...settled, message: messages.loading, loading: true, duration: 0 });

  work.then(
    (value) => showAs(TOAST_VARIANT.success)(describe(messages.success, value), settled),
    (reason: unknown) => showAs(TOAST_VARIANT.error)(describe(messages.error, reason), settled),
  );

  return work;
}

export const toastApi: ToastApi = {
  show: toastStore.show,
  success: showAs(TOAST_VARIANT.success),
  error: showAs(TOAST_VARIANT.error),
  warning: showAs(TOAST_VARIANT.warning),
  info: showAs(TOAST_VARIANT.info),
  promise: follow,
  dismiss: toastStore.dismiss,
  hide: toastStore.hide,
};

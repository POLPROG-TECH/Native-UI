import { devWarn } from '../../utils/devWarn';
import type { ActiveToast, ToastConfig, ToastId } from './types';

type Listener = () => void;
type ToastList = ReadonlyArray<ActiveToast>;

interface ToastStore {
  /** An id no other toast has. */
  createId: () => ToastId;
  show: (config: ToastConfig) => ToastId;
  dismiss: (id: ToastId) => void;
  hide: () => void;
  /** Drops a toast that finished its way out. */
  remove: (id: ToastId) => void;
  subscribe: (listener: Listener) => () => void;
  /** Oldest first. */
  getSnapshot: () => ToastList;
  /** @internal Increments the mounted-root counter and returns a cleanup. */
  registerRoot: () => () => void;
  /** @internal Used only by tests / Fast Refresh. */
  _resetForTest: () => void;
}

const NO_TOASTS: ToastList = [];

/**
 * Arrow properties stay bound when `useSyncExternalStore` receives them
 * detached from the store.
 */
class ToastQueue implements ToastStore {
  private toasts = NO_TOASTS;
  private nextId = 0;
  private rootCount = 0;
  private readonly listeners = new Set<Listener>();

  createId = (): ToastId => {
    this.nextId += 1;

    return `toast-${this.nextId}`;
  };

  show = (config: ToastConfig): ToastId => {
    const id = config.id ?? this.createId();
    const shown = { ...config, id, hasOwnId: config.id !== undefined, isLeaving: false };
    const isKnown = this.toasts.some((toast) => toast.id === id);

    this.replace(
      isKnown
        ? this.toasts.map((toast) => (toast.id === id ? shown : toast))
        : [...this.toasts, shown],
    );

    return id;
  };

  dismiss = (id: ToastId): void => this.leave((toast) => toast.id === id);

  hide = (): void => this.leave(() => true);

  remove = (id: ToastId): void => {
    this.replace(this.toasts.filter((toast) => toast.id !== id || !toast.isLeaving));
  };

  subscribe = (listener: Listener): (() => void) => {
    this.listeners.add(listener);

    return () => {
      this.listeners.delete(listener);
    };
  };

  getSnapshot = (): ToastList => this.toasts;

  registerRoot = (): (() => void) => {
    this.rootCount += 1;

    if (this.rootCount > 1) {
      devWarn('Multiple <Toast /> roots detected. Mount exactly one at the app root.');
    }

    return this.unregisterRoot;
  };

  _resetForTest = (): void => {
    this.toasts = NO_TOASTS;
    this.nextId = 0;
    this.rootCount = 0;
    this.listeners.clear();
  };

  /** Without a root nothing is on screen, so nothing has to find its way out. */
  private leave(matches: (toast: ActiveToast) => boolean): void {
    const isGoing = (toast: ActiveToast) => !toast.isLeaving && matches(toast);

    if (!this.toasts.some(isGoing)) {
      return;
    }

    this.replace(
      this.rootCount === 0
        ? this.toasts.filter((toast) => !isGoing(toast))
        : this.toasts.map((toast) => (isGoing(toast) ? { ...toast, isLeaving: true } : toast)),
    );
  }

  private replace(toasts: ToastList): void {
    this.toasts = toasts;
    this.notify();
  }

  /**
   * Waits for the end of the turn: StrictMode, Fast Refresh and a root that
   * moves in the tree unmount and mount again at once, which must not lose the
   * toasts.
   */
  private unregisterRoot = (): void => {
    this.rootCount = Math.max(0, this.rootCount - 1);

    if (this.rootCount === 0) {
      this.listeners.clear();
      this.clearWithoutRoot(this.toasts);

      return;
    }

    this.notify();
  };

  private clearWithoutRoot(orphans: ToastList): void {
    void Promise.resolve().then(() => {
      if (this.rootCount === 0 && this.toasts === orphans) {
        this.toasts = NO_TOASTS;
      }
    });
  }

  private notify(): void {
    this.listeners.forEach((listener) => listener());
  }
}

export const toastStore: ToastStore = new ToastQueue();

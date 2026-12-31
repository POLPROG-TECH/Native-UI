import { devWarn } from '../../utils/devWarn';
import type { ActiveToast, ToastConfig } from './types';

type Listener = () => void;

interface ToastStore {
  show: (config: ToastConfig) => void;
  hide: () => void;
  subscribe: (listener: Listener) => () => void;
  getSnapshot: () => ActiveToast | null;
  /** @internal Increments the mounted-root counter and returns a cleanup. */
  registerRoot: () => () => void;
  /** @internal Used only by tests / Fast Refresh. */
  _resetForTest: () => void;
}

/**
 * Arrow properties stay bound when `useSyncExternalStore` receives them
 * detached from the store.
 */
class ToastQueue implements ToastStore {
  private active: ActiveToast | null = null;
  private nextId = 0;
  private rootCount = 0;
  private readonly listeners = new Set<Listener>();

  show = (config: ToastConfig): void => {
    this.nextId += 1;
    this.active = { ...config, id: this.nextId };
    this.notify();
  };

  hide = (): void => {
    if (this.active === null) {
      return;
    }

    this.active = null;
    this.notify();
  };

  subscribe = (listener: Listener): (() => void) => {
    this.listeners.add(listener);

    return () => {
      this.listeners.delete(listener);
    };
  };

  getSnapshot = (): ActiveToast | null => this.active;

  registerRoot = (): (() => void) => {
    this.rootCount += 1;

    if (this.rootCount > 1) {
      devWarn('Multiple <Toast /> roots detected. Mount exactly one at the app root.');
    }

    return this.unregisterRoot;
  };

  _resetForTest = (): void => {
    this.active = null;
    this.nextId = 0;
    this.rootCount = 0;
    this.listeners.clear();
  };

  /**
   * Waits for the end of the turn: StrictMode, Fast Refresh and a root that
   * moves in the tree unmount and mount again at once, which must not lose the
   * toast.
   */
  private unregisterRoot = (): void => {
    this.rootCount = Math.max(0, this.rootCount - 1);

    if (this.rootCount === 0) {
      this.listeners.clear();
      this.clearWithoutRoot(this.active);

      return;
    }

    this.notify();
  };

  private clearWithoutRoot(orphan: ActiveToast | null): void {
    void Promise.resolve().then(() => {
      if (this.rootCount === 0 && this.active === orphan) {
        this.active = null;
      }
    });
  }

  private notify(): void {
    this.listeners.forEach((listener) => listener());
  }
}

export const toastStore: ToastStore = new ToastQueue();

import { toastStore } from '../../src/components/toast/toastStore';
import type { ActiveToast } from '../../src/components/toast/types';
import { withDev } from '../shared/withDev';

const MULTIPLE_ROOTS =
  '[native-ui] Multiple <Toast /> roots detected. Mount exactly one at the app root.';

function messages(): string[] {
  return toastStore.getSnapshot().map(({ message }) => message);
}

function leaving(): string[] {
  return toastStore
    .getSnapshot()
    .filter(({ isLeaving }) => isLeaving)
    .map(({ id }) => id);
}

describe('toastStore', () => {
  let warn: jest.SpyInstance;

  beforeEach(() => {
    toastStore._resetForTest();
    warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
  });

  afterEach(() => {
    toastStore._resetForTest();
    warn.mockRestore();
  });

  describe('GIVEN no toast and a subscriber', () => {
    describe('WHEN toasts are hidden, dismissed or removed', () => {
      it('THEN the list stays the same object, so nothing renders again', () => {
        const before = toastStore.getSnapshot();
        const listener = jest.fn();
        toastStore.subscribe(listener);

        toastStore.hide();
        toastStore.dismiss('unknown');

        expect(listener).not.toHaveBeenCalled();
        expect(toastStore.getSnapshot()).toBe(before);
      });
    });
  });

  describe('GIVEN toasts shown one after the other', () => {
    describe('WHEN the list is read', () => {
      it('THEN all of them are there, the oldest first, under the ids that show() returned', () => {
        const first = toastStore.show({ message: 'First' });
        const second = toastStore.show({ message: 'Second' });

        expect(first).not.toBe(second);
        expect(toastStore.getSnapshot()).toEqual<ActiveToast[]>([
          { message: 'First', id: first, hasOwnId: false, isLeaving: false },
          { message: 'Second', id: second, hasOwnId: false, isLeaving: false },
        ]);
      });
    });
  });

  describe('GIVEN a toast with an id chosen by the app', () => {
    describe('WHEN the same id is shown again', () => {
      it('THEN the toast changes in its place in the list', () => {
        toastStore.show({ id: 'upload', message: 'Uploading' });
        toastStore.show({ message: 'Saved' });

        const id = toastStore.show({ id: 'upload', message: 'Uploaded' });

        expect(id).toBe('upload');
        expect(messages()).toEqual(['Uploaded', 'Saved']);
        expect(toastStore.getSnapshot()[0]?.hasOwnId).toBe(true);
      });
    });
  });

  describe('GIVEN a mounted root and two toasts', () => {
    let first: string;
    let second: string;

    beforeEach(() => {
      toastStore.registerRoot();
      first = toastStore.show({ message: 'First' });
      second = toastStore.show({ message: 'Second' });
    });

    describe('WHEN one is dismissed', () => {
      it('THEN only that one leaves, and it is gone once its way out is over', () => {
        toastStore.dismiss(first);

        expect(leaving()).toEqual([first]);

        toastStore.remove(first);

        expect(messages()).toEqual(['Second']);
      });
    });

    describe('WHEN one is dismissed twice', () => {
      it('THEN the second time changes nothing', () => {
        toastStore.dismiss(first);
        const listener = jest.fn();
        toastStore.subscribe(listener);

        toastStore.dismiss(first);

        expect(listener).not.toHaveBeenCalled();
      });
    });

    describe('WHEN all are hidden', () => {
      it('THEN all of them leave', () => {
        toastStore.hide();

        expect(leaving()).toEqual([first, second]);
      });
    });

    describe('WHEN a leaving toast is shown again before it is gone', () => {
      it('THEN it stays, also when its way out ends', () => {
        toastStore.dismiss(first);
        toastStore.show({ id: first, message: 'First, again' });
        toastStore.remove(first);

        expect(leaving()).toEqual([]);
        expect(messages()).toEqual(['First, again', 'Second']);
      });
    });
  });

  describe('GIVEN toasts and no mounted root', () => {
    describe('WHEN they are hidden', () => {
      it('THEN they are gone at once, because nothing can show their way out', () => {
        toastStore.show({ message: 'Too early' });

        toastStore.hide();

        expect(toastStore.getSnapshot()).toEqual([]);
      });
    });
  });

  describe('GIVEN an unsubscribed listener', () => {
    describe('WHEN a toast is shown', () => {
      it('THEN the listener is not notified', () => {
        const listener = jest.fn();
        const unsubscribe = toastStore.subscribe(listener);
        unsubscribe();

        toastStore.show({ message: 'Saved' });

        expect(listener).not.toHaveBeenCalled();
      });
    });
  });

  describe('GIVEN one mounted Toast root in a development build', () => {
    describe('WHEN a second root registers', () => {
      it('THEN a single dev warning asks for exactly one root', () => {
        withDev(() => {
          toastStore.registerRoot();
          toastStore.registerRoot();
        });

        expect(warn).toHaveBeenCalledTimes(1);
        expect(warn).toHaveBeenCalledWith(MULTIPLE_ROOTS);
      });
    });
  });

  describe('GIVEN one mounted Toast root in a production build', () => {
    describe('WHEN a second root registers', () => {
      it('THEN no warning is logged', () => {
        toastStore.registerRoot();
        toastStore.registerRoot();

        expect(warn).not.toHaveBeenCalled();
      });
    });
  });

  describe('GIVEN two mounted roots, a toast and a subscriber', () => {
    describe('WHEN one root unmounts', () => {
      it('THEN the toast stays and the subscriber is notified', () => {
        const unregisterFirst = toastStore.registerRoot();
        toastStore.registerRoot();
        toastStore.show({ message: 'Saved' });
        const listener = jest.fn();
        toastStore.subscribe(listener);

        unregisterFirst();

        expect(messages()).toEqual(['Saved']);
        expect(listener).toHaveBeenCalledTimes(1);
      });
    });

    describe('WHEN both roots unmount', () => {
      it('THEN the toast is cleared and the subscriber is dropped', async () => {
        const unregisterFirst = toastStore.registerRoot();
        const unregisterSecond = toastStore.registerRoot();
        toastStore.show({ message: 'Saved' });
        const listener = jest.fn();
        toastStore.subscribe(listener);

        unregisterFirst();
        unregisterSecond();
        await Promise.resolve();
        const afterUnmount = messages();
        toastStore.show({ message: 'After unmount' });

        expect(afterUnmount).toEqual([]);
        expect(listener).toHaveBeenCalledTimes(1);
        expect(messages()).toEqual(['After unmount']);
      });
    });
  });

  describe('GIVEN no mounted root', () => {
    describe('WHEN an extra unregister runs (e.g. a StrictMode double cleanup)', () => {
      it('THEN the next root registers as the only one, without a warning', () => {
        const unregister = toastStore.registerRoot();
        unregister();
        unregister();

        withDev(() => {
          toastStore.registerRoot();
        });

        expect(warn).not.toHaveBeenCalled();
      });
    });
  });
});

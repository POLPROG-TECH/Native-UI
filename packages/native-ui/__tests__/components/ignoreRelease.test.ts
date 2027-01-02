import { fireEvent } from '@testing-library/react';
import { Platform } from 'react-native';
import { ignoreRelease } from '../../src/components/menu/ignoreRelease';

/** `fireEvent` answers `false` when somebody prevented what the browser does by itself. */
const isLeftAlone = (type: 'touchEnd' | 'contextMenu') => fireEvent[type](document.body);

describe('ignoreRelease', () => {
  beforeEach(() => {
    Platform.OS = 'web';
  });

  afterEach(() => {
    fireEvent.touchCancel(document.body);
    Platform.OS = 'ios';
  });

  describe('GIVEN a finger that has opened a menu', () => {
    describe('WHEN it is lifted', () => {
      it('THEN the browser makes no click of it, and of the next touch it does', () => {
        ignoreRelease();

        expect(isLeftAlone('touchEnd')).toBe(false);
        expect(isLeftAlone('touchEnd')).toBe(true);
      });

      it('THEN the held element still hears about it', () => {
        const onTouchEnd = jest.fn();
        document.body.addEventListener('touchend', onTouchEnd, { once: true });
        ignoreRelease();

        fireEvent.touchEnd(document.body);

        expect(onTouchEnd).toHaveBeenCalledTimes(1);
      });
    });

    describe('WHEN the browser asks for its own menu during the press', () => {
      it('THEN nobody hears about it', () => {
        const onContextMenu = jest.fn();
        document.body.addEventListener('contextmenu', onContextMenu);
        ignoreRelease();

        expect(isLeftAlone('contextMenu')).toBe(false);
        expect(onContextMenu).not.toHaveBeenCalled();

        document.body.removeEventListener('contextmenu', onContextMenu);
      });
    });
  });

  describe('GIVEN a mouse button that has opened a menu', () => {
    describe('WHEN it is let go', () => {
      it('THEN the next touch and the next right click are left alone', () => {
        ignoreRelease();

        fireEvent.mouseUp(document.body);

        expect(isLeftAlone('touchEnd')).toBe(true);
        expect(isLeftAlone('contextMenu')).toBe(true);
      });
    });
  });

  describe('GIVEN a phone', () => {
    describe('WHEN a long press has opened a menu', () => {
      it('THEN no listener is added', () => {
        Platform.OS = 'ios';

        ignoreRelease();

        expect(isLeftAlone('touchEnd')).toBe(true);
      });
    });
  });
});

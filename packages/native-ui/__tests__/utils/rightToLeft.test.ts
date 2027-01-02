import { I18nManager, Platform } from 'react-native';
import { isRightToLeft } from '../../src/utils/rightToLeft';

describe('isRightToLeft', () => {
  afterEach(() => {
    Platform.OS = 'ios';
    I18nManager.isRTL = false;
    document.documentElement.dir = '';
  });

  describe('GIVEN a phone', () => {
    describe('WHEN the app runs from right to left', () => {
      it('THEN the direction comes from React Native', () => {
        expect(isRightToLeft()).toBe(false);

        I18nManager.isRTL = true;

        expect(isRightToLeft()).toBe(true);
      });
    });
  });

  describe('GIVEN a browser, where React Native Web has no such setting', () => {
    describe('WHEN the page runs from right to left', () => {
      it('THEN the direction comes from the page', () => {
        Platform.OS = 'web';

        expect(isRightToLeft()).toBe(false);

        document.documentElement.dir = 'rtl';

        expect(isRightToLeft()).toBe(true);
      });
    });
  });
});

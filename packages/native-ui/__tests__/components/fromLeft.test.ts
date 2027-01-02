import { I18nManager, Platform } from 'react-native';
import { fromLeft } from '../../src/components/popover/fromLeft';

const BOX = { left: 40, width: 200, containerWidth: 375 };

describe('fromLeft', () => {
  afterEach(() => {
    Platform.OS = 'ios';
    I18nManager.isRTL = false;
  });

  describe('GIVEN a phone', () => {
    describe('WHEN the app is left to right', () => {
      it('THEN the start of the line is the left side', () => {
        expect(fromLeft(BOX)).toEqual({ start: 40 });
      });
    });

    describe('WHEN the app is right to left', () => {
      it('THEN the distance counts from the right side', () => {
        I18nManager.isRTL = true;

        expect(fromLeft(BOX)).toEqual({ start: 135 });
      });
    });
  });

  describe('GIVEN a browser', () => {
    describe('WHEN a box is placed', () => {
      it('THEN left stays left in every direction', () => {
        Platform.OS = 'web';

        expect(fromLeft(BOX)).toEqual({ left: 40 });
      });
    });
  });
});

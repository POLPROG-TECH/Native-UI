import { Platform } from 'react-native';
import { layeredShadow, platformShadow } from '../../src/tokens/shadows';

const SPEC = { color: '#102030', y: 4, radius: 8, opacity: 0.25, androidElevation: 3 };

describe('platformShadow', () => {
  afterEach(() => {
    Platform.OS = 'ios';
  });

  describe('GIVEN one shadow', () => {
    describe('WHEN it is drawn on each platform', () => {
      it('THEN each gets the form it understands', () => {
        const drawnOn = (os: typeof Platform.OS) => {
          Platform.OS = os;

          return platformShadow(SPEC);
        };

        expect(drawnOn('ios')).toEqual({
          shadowColor: '#102030',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.25,
          shadowRadius: 8,
        });
        expect(drawnOn('android')).toEqual({ elevation: 3 });
        expect(drawnOn('web')).toEqual({
          boxShadow: [{ offsetX: 0, offsetY: 4, blurRadius: 16, color: 'rgba(16,32,48,0.25)' }],
        });
      });
    });
  });
});

describe('layeredShadow', () => {
  describe('GIVEN a shadow of two layers', () => {
    describe('WHEN it is drawn', () => {
      it('THEN each layer keeps its own color, spread and side of the edge', () => {
        const { boxShadow } = layeredShadow('#000000', [
          { y: 1, blur: 2, opacity: 0.5 },
          { y: 1, blur: 0, spread: -2, color: '#FFFFFF', opacity: 0.1, inset: true },
        ]);

        expect(boxShadow).toEqual([
          {
            offsetX: 0,
            offsetY: 1,
            blurRadius: 2,
            spreadDistance: 0,
            color: 'rgba(0,0,0,0.5)',
            inset: false,
          },
          {
            offsetX: 0,
            offsetY: 1,
            blurRadius: 0,
            spreadDistance: -2,
            color: 'rgba(255,255,255,0.1)',
            inset: true,
          },
        ]);
      });
    });
  });
});

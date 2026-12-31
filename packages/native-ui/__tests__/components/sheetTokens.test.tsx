import { resolveSheetDurations } from '../../src/components/bottomSheet/sheetTokens';
import { captureTheme } from '../test-utils';

describe('resolveSheetDurations', () => {
  describe('GIVEN a sheet with its own durations', () => {
    const components = { bottomSheet: { enterDurationMs: 410, exitDurationMs: 190 } };

    describe('WHEN motion is welcome', () => {
      it('THEN it slides in and out for that long', () => {
        expect(resolveSheetDurations(captureTheme({ components }))).toEqual({
          enterMs: 410,
          exitMs: 190,
        });
      });
    });

    describe('WHEN the user asked for less motion', () => {
      it('THEN it opens and closes at once', () => {
        const theme = captureTheme({ components, reduceAnimations: true });

        expect(resolveSheetDurations(theme)).toEqual({ enterMs: 0, exitMs: 0 });
      });
    });
  });
});

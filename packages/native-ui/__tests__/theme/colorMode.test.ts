import { isDarkMode } from '../../src/theme/colorMode';

describe('isDarkMode', () => {
  describe('GIVEN an app that follows the device', () => {
    describe('WHEN the device reports its scheme', () => {
      it.each([
        ['dark', true],
        ['light', false],
        [undefined, false],
        [null, false],
      ] as const)('THEN the app follows it (%s)', (systemScheme, expected) => {
        expect(isDarkMode('system', systemScheme)).toBe(expected);
      });
    });
  });

  describe('GIVEN an app that chose a mode', () => {
    describe('WHEN the device reports the other one', () => {
      it('THEN the choice of the app wins', () => {
        expect(isDarkMode('dark', 'light')).toBe(true);
        expect(isDarkMode('light', 'dark')).toBe(false);
      });
    });
  });
});

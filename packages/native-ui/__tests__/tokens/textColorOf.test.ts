import { textColorOf, type TextColorToken } from '../../src/tokens';
import { captureTheme } from '../test-utils';

const FILLS: ReadonlyArray<[TextColorToken, TextColorToken]> = [
  ['primary', 'primaryText'],
  ['success', 'successText'],
  ['warning', 'warningText'],
  ['error', 'errorText'],
  ['info', 'infoText'],
];

describe('textColorOf', () => {
  describe('GIVEN a fill color', () => {
    describe('WHEN it is used for text', () => {
      it.each(FILLS)('THEN %s becomes its readable shade %s', (fill, readable) => {
        const { colors } = captureTheme();

        expect(textColorOf(colors, fill)).toBe(colors[readable]);
      });
    });
  });

  describe('GIVEN a color that is made for text', () => {
    describe('WHEN it is used for text', () => {
      it('THEN it stays as it is', () => {
        const { colors } = captureTheme();

        expect(textColorOf(colors, 'textSecondary')).toBe(colors.textSecondary);
      });
    });
  });
});

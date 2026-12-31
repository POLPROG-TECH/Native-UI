import { Text } from 'react-native';
import { StatTile } from '../../src/components/StatTile';
import { captureTheme, renderWithTheme, screen } from './test-utils';

describe('StatTile (real React Native renderer)', () => {
  describe('GIVEN a tile with a number and a caption', () => {
    describe('WHEN the accessibility tree is queried', () => {
      it('THEN it is one phrase with the label, the number and the caption', async () => {
        const { statValue } = (await captureTheme()).labels;
        await renderWithTheme(<StatTile label="Best" value={358} caption="new record" />);
        const name = `${statValue('Best', '358')}, new record`;

        expect(screen.getByRole('text', { name })).toBeOnTheScreen();
      });
    });
  });

  describe('GIVEN a tile whose value is an element', () => {
    describe('WHEN the accessibility tree is queried', () => {
      it('THEN no name without the value hides it from screen readers', async () => {
        await renderWithTheme(<StatTile label="Best" value={<Text>358</Text>} testID="tile" />);

        expect(screen.getByTestId('tile')).not.toHaveProp('accessibilityLabel');
        expect(screen.getByText('358')).toBeOnTheScreen();
      });
    });
  });

  describe('GIVEN a tile with a long value', () => {
    describe('WHEN it is drawn', () => {
      it('THEN the value stays on one line and shrinks down to the scale of the token', async () => {
        const { minimumFontScale } = (await captureTheme()).components.statTile;
        await renderWithTheme(<StatTile label="Year" value="1 234 567,89 zl" />);

        const value = screen.getByText('1 234 567,89 zl');

        expect(value).toHaveProp('numberOfLines', 1);
        expect(value).toHaveProp('adjustsFontSizeToFit', true);
        expect(value).toHaveProp('minimumFontScale', minimumFontScale);
      });
    });
  });

  describe('GIVEN a value that changes, like a clock', () => {
    describe('WHEN it is drawn', () => {
      it('THEN all figures have one width, so the value does not jitter', async () => {
        await renderWithTheme(<StatTile label="Time" value="01:24" />);

        expect(screen.getByText('01:24')).toHaveStyle({ fontVariant: ['tabular-nums'] });
      });
    });
  });
});

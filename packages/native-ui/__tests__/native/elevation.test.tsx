import { StyleSheet, Text } from 'react-native';
import { Card } from '../../src/components/Card';
import { CARD_ELEVATION } from '../../src/components/card/types';
import { Box } from '../../src/primitives/Box';
import { HStack, VStack } from '../../src/primitives/Stack';
import { elevation } from '../../src/tokens/spacing';
import { typedKeys } from '../../src/utils/typedKeys';
import { captureTheme, renderWithTheme, screen } from './test-utils';

const SURFACES = [
  { name: 'Box', Surface: Box },
  { name: 'VStack', Surface: VStack },
  { name: 'HStack', Surface: HStack },
];

describe('Elevation (real React Native renderer)', () => {
  describe.each(SURFACES)('GIVEN a $name', ({ Surface }) => {
    describe('WHEN it is raised to a level', () => {
      it.each(typedKeys(elevation))(
        'THEN it casts the shadow of that level (%s)',
        async (level) => {
          const theme = await captureTheme();

          await renderWithTheme(<Surface testID="surface" elevation={level} />);

          expect(screen.getByTestId('surface')).toHaveStyle(theme.elevation[level]);
        },
      );
    });

    describe('WHEN it has no elevation', () => {
      it('THEN it casts no shadow', async () => {
        await renderWithTheme(<Surface testID="surface" />);

        const { style } = screen.getByTestId('surface').props;
        expect(StyleSheet.flatten(style)).not.toHaveProperty('shadowOpacity');
      });
    });
  });

  describe('GIVEN a Card', () => {
    describe('WHEN it has its own elevation', () => {
      it.each(Object.values(CARD_ELEVATION))(
        'THEN it casts the shadow of that level (%s)',
        async (level) => {
          const theme = await captureTheme();

          await renderWithTheme(
            <Card testID="card" elevation={level}>
              <Text>Report</Text>
            </Card>,
          );

          expect(screen.getByTestId('card')).toHaveStyle(theme.elevation[level]);
        },
      );
    });

    describe('WHEN its elevation is left out', () => {
      it('THEN it casts the medium shadow', async () => {
        const theme = await captureTheme();

        await renderWithTheme(
          <Card testID="card">
            <Text>Report</Text>
          </Card>,
        );

        expect(screen.getByTestId('card')).toHaveStyle(theme.elevation.md);
      });
    });
  });
});

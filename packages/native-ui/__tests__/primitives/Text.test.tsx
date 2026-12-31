import { screen } from '@testing-library/react';
import { Text } from '../../src/primitives/Text';
import { typography } from '../../src/tokens/typography';
import { typedKeys } from '../../src/utils/typedKeys';
import { captureTheme, css, renderWithTheme, typeface } from '../test-utils';

describe('Text', () => {
  describe('GIVEN a Text with only its content', () => {
    describe('WHEN it is rendered', () => {
      it('THEN it is body text in the primary text color', () => {
        const theme = captureTheme();

        renderWithTheme(<Text>Hello World</Text>);

        expect(screen.getByText('Hello World')).toHaveStyle({
          ...typeface(theme.typography.body),
          color: theme.colors.textPrimary,
        });
      });
    });
  });

  describe('GIVEN each typography variant', () => {
    describe('WHEN a Text is rendered with it', () => {
      it.each(typedKeys(typography))(
        'THEN it takes the size, weight and line height of that token (%s)',
        (variant) => {
          const theme = captureTheme();

          renderWithTheme(<Text variant={variant}>{variant}</Text>);

          expect(screen.getByText(variant)).toHaveStyle(typeface(theme.typography[variant]));
        },
      );
    });
  });

  describe('GIVEN a Text with an accent color', () => {
    describe('WHEN it is rendered', () => {
      it('THEN it uses the readable shade, not the accent of filled surfaces', () => {
        const { colors } = captureTheme();

        renderWithTheme(<Text color="primary">Open</Text>);

        expect(screen.getByText('Open')).toHaveStyle({ color: colors.primaryText });
        expect(screen.getByText('Open')).not.toHaveStyle({ color: colors.primary });
      });
    });
  });

  describe('GIVEN a Text with align="center"', () => {
    describe('WHEN it is rendered', () => {
      it('THEN it is centered', () => {
        renderWithTheme(<Text align="center">Centered</Text>);

        expect(screen.getByText('Centered')).toHaveStyle({ textAlign: 'center' });
      });
    });
  });

  describe('GIVEN a Text whose own style disagrees with its variant and color', () => {
    describe('WHEN it is rendered', () => {
      it('THEN the own style wins', () => {
        renderWithTheme(
          <Text variant="h1" color="textSecondary" style={{ fontSize: 9, color: '#ff0000' }}>
            Fine print
          </Text>,
        );

        expect(screen.getByText('Fine print')).toHaveStyle(
          css({ fontSize: '9px', color: '#ff0000' }),
        );
      });
    });
  });
});

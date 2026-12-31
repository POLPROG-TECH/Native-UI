import { screen } from '@testing-library/react';
import { Platform } from 'react-native';
import { Heading } from '../../src/primitives/Heading';
import { captureTheme, renderWithTheme, typeface } from '../test-utils';

const LEVELS = [
  { level: 'display', variant: 'displayLarge', announced: '1' },
  { level: 'displayMedium', variant: 'displayMedium', announced: '1' },
  { level: 1, variant: 'h1', announced: '1' },
  { level: 2, variant: 'h2', announced: '2' },
  { level: 3, variant: 'h3', announced: '3' },
] as const;

describe('Heading', () => {
  describe('GIVEN a Heading with only its text', () => {
    describe('WHEN it is rendered', () => {
      it('THEN it is announced as a heading and looks like a level 1 title', () => {
        const theme = captureTheme();

        renderWithTheme(<Heading>Page Title</Heading>);

        const heading = screen.getByRole('header');
        expect(heading).toHaveTextContent('Page Title');
        expect(heading).toHaveStyle({
          ...typeface(theme.typography.h1),
          color: theme.colors.textPrimary,
        });
      });
    });
  });

  describe('GIVEN each heading level', () => {
    describe('WHEN it is rendered', () => {
      it.each(LEVELS)(
        'THEN level $level is set in the $variant type style',
        ({ level, variant }) => {
          const theme = captureTheme();

          renderWithTheme(<Heading level={level}>Title</Heading>);

          expect(screen.getByRole('header')).toHaveStyle(typeface(theme.typography[variant]));
        },
      );
    });
  });

  describe('GIVEN headings of different levels in a browser', () => {
    afterEach(() => {
      jest.restoreAllMocks();
    });

    describe('WHEN they are rendered', () => {
      it.each(LEVELS)(
        'THEN level $level is announced as level $announced',
        ({ level, announced }) => {
          jest.replaceProperty(Platform, 'OS', 'web');

          renderWithTheme(<Heading level={level}>Title</Heading>);

          expect(screen.getByRole('header')).toHaveAttribute('aria-level', announced);
        },
      );
    });
  });

  describe('GIVEN a Heading with an accent color and align="center"', () => {
    describe('WHEN it is rendered', () => {
      it('THEN it is centered and uses the readable shade of that accent', () => {
        const { colors } = captureTheme();

        renderWithTheme(
          <Heading color="error" align="center">
            Payment failed
          </Heading>,
        );

        expect(screen.getByRole('header')).toHaveStyle({
          color: colors.errorText,
          textAlign: 'center',
        });
      });
    });
  });
});

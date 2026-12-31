import { screen } from '@testing-library/react';
import { SectionLabel } from '../../src/primitives/SectionLabel';
import { TEXT_TRANSFORM } from '../../src/primitives/textTransform';
import { captureTheme, px, renderWithTheme, typeface } from '../test-utils';

describe('SectionLabel', () => {
  describe('GIVEN a SectionLabel with only its text', () => {
    describe('WHEN it is rendered', () => {
      it('THEN the text is a heading in small, quiet capitals', () => {
        const theme = captureTheme();

        renderWithTheme(<SectionLabel>Account</SectionLabel>);

        const label = screen.getByRole('header');
        expect(label).toHaveTextContent('Account');
        expect(label).toHaveStyle({
          ...typeface(theme.typography.overline),
          color: theme.colors.textTertiary,
          textTransform: 'uppercase',
        });
      });

      it('THEN the spacing around it comes from the section label tokens', () => {
        const { paddingHorizontal, marginTop, marginBottom } =
          captureTheme().components.sectionLabel;

        renderWithTheme(<SectionLabel testID="label">Account</SectionLabel>);

        expect(screen.getByTestId('label')).toHaveStyle({
          paddingLeft: px(paddingHorizontal),
          paddingRight: px(paddingHorizontal),
          marginTop: px(marginTop),
          marginBottom: px(marginBottom),
        });
      });
    });
  });

  describe('GIVEN a SectionLabel with another letter case', () => {
    describe('WHEN it is rendered', () => {
      it.each([TEXT_TRANSFORM.lowercase, TEXT_TRANSFORM.capitalize])(
        'THEN the text is shown in that case (%s)',
        (transform) => {
          renderWithTheme(<SectionLabel transform={transform}>hello World</SectionLabel>);

          expect(screen.getByText('hello World')).toHaveStyle({ textTransform: transform });
        },
      );

      it('THEN "none" leaves the text as it was written', () => {
        renderWithTheme(<SectionLabel transform="none">hello World</SectionLabel>);

        expect(screen.getByText('hello World').style.textTransform).toBe('');
      });
    });
  });

  describe('GIVEN a SectionLabel with its own color', () => {
    describe('WHEN it is rendered', () => {
      it('THEN that color replaces the quiet default', () => {
        renderWithTheme(<SectionLabel color="#ff0000">Red</SectionLabel>);

        expect(screen.getByText('Red')).toHaveStyle({ color: '#ff0000' });
      });
    });
  });
});

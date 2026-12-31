import { screen } from '@testing-library/react';
import { ListHeader, type ListHeaderProps } from '../../src/components/ListHeader';
import { LIST_HEADER_SIZE } from '../../src/components/listHeader/types';
import { TEXT_TRANSFORM } from '../../src/primitives/textTransform';
import { captureTheme, px, renderWithTheme, typeface } from '../test-utils';

function renderTitle(props: Partial<ListHeaderProps> = {}) {
  renderWithTheme(<ListHeader title="Settings" {...props} />);

  return screen.getByRole('header');
}

describe('ListHeader', () => {
  describe('GIVEN a ListHeader with a title and a subtitle', () => {
    describe('WHEN the component is rendered inside a theme provider', () => {
      it('THEN the title is a heading above a quieter subtitle', () => {
        const { colors, components, typography } = captureTheme();

        const title = renderTitle({ subtitle: 'Your account' });

        const subtitle = screen.getByText('Your account');
        expect(title).toHaveTextContent('Settings');
        expect(title.nextElementSibling).toBe(subtitle);
        expect(subtitle).toHaveStyle({
          ...typeface(typography.bodySmall),
          color: colors.textSecondary,
          marginTop: px(components.listHeader.subtitleMarginTop),
        });
      });
    });
  });

  describe('GIVEN each ListHeader size', () => {
    describe('WHEN it is rendered', () => {
      it.each([
        { size: LIST_HEADER_SIZE.lg, variant: 'h1', color: 'textPrimary' },
        { size: LIST_HEADER_SIZE.md, variant: 'h3', color: 'textPrimary' },
        { size: LIST_HEADER_SIZE.sm, variant: 'title', color: 'textPrimary' },
        { size: LIST_HEADER_SIZE.xs, variant: 'overline', color: 'textTertiary' },
      ] as const)('THEN the $size title is $variant in $color', ({ size, variant, color }) => {
        const { colors, typography } = captureTheme();

        expect(renderTitle({ size })).toHaveStyle({
          ...typeface(typography[variant]),
          color: colors[color],
        });
      });
    });

    describe('WHEN the size is left out', () => {
      it('THEN it is the large heading of a page', () => {
        const { components, typography } = captureTheme();

        const title = renderTitle();

        expect(title).toHaveStyle(typeface(typography.h1));
        expect(title.parentElement).toHaveStyle({
          marginBottom: px(components.listHeader.lg.marginBottom),
        });
      });
    });
  });

  describe('GIVEN a ListHeader with a text transform', () => {
    describe('WHEN the component is rendered inside a theme provider', () => {
      it.each([TEXT_TRANSFORM.uppercase, TEXT_TRANSFORM.lowercase, TEXT_TRANSFORM.capitalize])(
        'THEN %s changes how the title looks, not its text',
        (transform) => {
          const title = renderTitle({ title: 'My Trips', transform });

          expect(title).toHaveTextContent('My Trips');
          expect(title).toHaveStyle({ textTransform: transform });
        },
      );

      it('THEN "none" also turns off the uppercase of the smallest size', () => {
        const title = renderTitle({ size: LIST_HEADER_SIZE.xs, transform: TEXT_TRANSFORM.none });

        expect(title.style.textTransform).toBe('');
      });

      it('THEN a function rewrites the text itself', () => {
        const title = renderTitle({ title: 'abc', transform: (text) => `${text}!` });

        expect(title).toHaveTextContent('abc!');
      });
    });
  });
});

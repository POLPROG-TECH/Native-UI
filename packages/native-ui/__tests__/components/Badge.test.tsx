import { screen } from '@testing-library/react';
import { Badge, type BadgeProps } from '../../src/components/Badge';
import { BADGE_VARIANT } from '../../src/components/badge/types';
import { captureTheme, px, renderWithTheme } from '../test-utils';

function renderBadge(props: BadgeProps = {}) {
  renderWithTheme(<Badge testID="badge" {...props} />);

  return screen.getByTestId('badge');
}

describe('Badge', () => {
  describe('GIVEN a Badge with something to say', () => {
    describe('WHEN the component is rendered inside a theme provider', () => {
      it.each([
        { props: { label: 'New' }, shown: 'New' },
        { props: { count: 7, max: 99 }, shown: '7' },
        { props: { count: 250, max: 99 }, shown: '99+' },
        { props: { count: 0, hideZero: false }, shown: '0' },
      ])('THEN it shows "$shown" for $props', ({ props, shown }) => {
        expect(renderBadge(props).textContent).toBe(shown);
      });
    });
  });

  describe('GIVEN a Badge with a count of 0', () => {
    describe('WHEN the component is rendered inside a theme provider', () => {
      it('THEN nothing is drawn', () => {
        renderWithTheme(<Badge count={0} testID="badge" />);

        expect(screen.queryByTestId('badge')).not.toBeInTheDocument();
      });
    });
  });

  describe('GIVEN each Badge variant', () => {
    describe('WHEN it has a text', () => {
      it.each([
        { variant: BADGE_VARIANT.primary, ink: 'onPrimary' },
        { variant: BADGE_VARIANT.error, ink: 'onError' },
        { variant: BADGE_VARIANT.warning, ink: 'onWarning' },
        { variant: BADGE_VARIANT.success, ink: 'onSuccess' },
        { variant: BADGE_VARIANT.info, ink: 'onInfo' },
      ] as const)('THEN a $variant pill has its own fill under $ink text', ({ variant, ink }) => {
        const { colors } = captureTheme();

        const pill = renderBadge({ count: 3, variant });

        expect(pill).toHaveStyle({ backgroundColor: colors[variant] });
        expect(screen.getByText('3')).toHaveStyle({ color: colors[ink] });
      });
    });

    describe('WHEN it has neither a text nor a count', () => {
      it.each(Object.values(BADGE_VARIANT))(
        'THEN it is a small dot in its color (%s)',
        (variant) => {
          const { colors, components } = captureTheme();
          const { dotSize } = components.badge;

          const dot = renderBadge({ variant });

          expect(dot).toBeEmptyDOMElement();
          expect(dot).toHaveStyle({
            width: px(dotSize),
            borderRadius: px(dotSize / 2),
            backgroundColor: colors[variant],
          });
        },
      );
    });

    describe('WHEN the variant is left out', () => {
      it('THEN it has the color of errors', () => {
        const { error } = captureTheme().colors;

        expect(renderBadge({ count: 3 })).toHaveStyle({ backgroundColor: error });
      });
    });
  });
});

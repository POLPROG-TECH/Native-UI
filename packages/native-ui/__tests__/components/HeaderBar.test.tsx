import { Text } from 'react-native';
import { screen, fireEvent } from '@testing-library/react';
import { HeaderBar, type HeaderBarProps } from '../../src/components/HeaderBar';
import { HEADER_BAR_VARIANT } from '../../src/components/headerBar/types';
import { captureTheme, renderWithTheme, typeface } from '../test-utils';

function renderHeader(props: HeaderBarProps) {
  renderWithTheme(<HeaderBar testID="header" {...props} />);

  return screen.getByTestId('header');
}

describe('HeaderBar', () => {
  describe('GIVEN each HeaderBar variant', () => {
    describe('WHEN the component is rendered inside a theme provider', () => {
      it.each([
        { variant: HEADER_BAR_VARIANT.regular, token: 'regularTitleVariant' },
        { variant: HEADER_BAR_VARIANT.large, token: 'largeTitleVariant' },
      ] as const)('THEN a $variant title has the type style of its token', ({ variant, token }) => {
        const { colors, components, typography } = captureTheme();

        renderHeader({ title: 'Settings', variant });

        const title = screen.getByRole('header');
        expect(title).toHaveTextContent('Settings');
        expect(title).toHaveStyle({
          ...typeface(typography[components.headerBar[token]]),
          color: colors.textPrimary,
        });
      });
    });

    describe('WHEN the variant is left out', () => {
      it('THEN the title is a regular one', () => {
        const { components, typography } = captureTheme();

        renderHeader({ title: 'Settings' });

        expect(screen.getByRole('header')).toHaveStyle(
          typeface(typography[components.headerBar.regularTitleVariant]),
        );
      });
    });
  });

  describe('GIVEN a HeaderBar with a mocked onBack callback', () => {
    describe('WHEN the back button is clicked', () => {
      it('THEN the callback was invoked once', () => {
        const onBack = jest.fn();
        renderHeader({ title: 'Profile', onBack });

        fireEvent.click(screen.getByRole('button', { name: 'Go back' }));

        expect(onBack).toHaveBeenCalledTimes(1);
      });
    });
  });

  describe('GIVEN a HeaderBar without an onBack prop', () => {
    describe('WHEN the component is rendered inside a theme provider', () => {
      it('THEN no back button is present in the document', () => {
        renderHeader({ title: 'Home' });

        expect(screen.queryByRole('button')).not.toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a HeaderBar configured with a custom back accessibility label', () => {
    describe('WHEN the component is rendered inside a theme provider', () => {
      it('THEN the back button uses the custom label', () => {
        renderHeader({ title: 'X', onBack: () => {}, backAccessibilityLabel: 'Wstecz' });

        expect(screen.getByRole('button', { name: 'Wstecz' })).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a HeaderBar with a right slot element', () => {
    describe('WHEN the component is rendered inside a theme provider', () => {
      it('THEN it stands after the title in place of the empty slot', () => {
        const header = renderHeader({ title: 'X', right: <Text>RIGHT</Text> });

        expect(header.children).toHaveLength(3);
        expect(header.lastChild).toHaveTextContent('RIGHT');
      });
    });
  });

  describe('GIVEN a HeaderBar without a title prop', () => {
    describe('WHEN the component is rendered inside a theme provider', () => {
      it('THEN a spacer keeps both slots at the edges and no heading is announced', () => {
        const header = renderHeader({ onBack: () => {}, right: <Text>RIGHT</Text> });

        expect(screen.queryByRole('header')).not.toBeInTheDocument();
        expect(header.children[0]).toHaveAccessibleName('Go back');
        expect(header.children[1]).toHaveStyle({ flex: 1 });
        expect(header.children[2]).toHaveTextContent('RIGHT');
      });
    });
  });
});

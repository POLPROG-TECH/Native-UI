import { Text } from 'react-native';
import { screen } from '@testing-library/react';
import { ScreenContainer, type ScreenContainerProps } from '../../src/components/ScreenContainer';
import { captureTheme, px, renderWithTheme } from '../test-utils';

const mockInsets = { top: 47, bottom: 34, left: 0, right: 0 };

jest.mock('react-native-safe-area-context', () => ({ useSafeAreaInsets: () => mockInsets }));

function renderScreen(props: Partial<ScreenContainerProps> = {}) {
  renderWithTheme(
    <ScreenContainer testID="screen" {...props}>
      <Text>Body</Text>
    </ScreenContainer>,
  );

  return screen.getByTestId('screen');
}

describe('ScreenContainer', () => {
  describe('GIVEN a ScreenContainer wrapping some body text', () => {
    describe('WHEN the component is rendered', () => {
      it('THEN the body lies on the background color between the gutters of the token', () => {
        const { colors, components } = captureTheme();
        const gutter = px(components.screenContainer.paddingHorizontal);

        const container = renderScreen();

        expect(container).toHaveTextContent('Body');
        expect(container).toHaveStyle({
          backgroundColor: colors.background,
          paddingLeft: gutter,
          paddingRight: gutter,
        });
      });

      it('THEN `padded={false}` lets it reach both sides', () => {
        const { style } = renderScreen({ padded: false });

        expect([style.paddingLeft, style.paddingRight]).toEqual(['', '']);
      });
    });
  });

  describe('GIVEN a phone with a notch and a home indicator', () => {
    describe('WHEN the component is rendered', () => {
      it.each<{ edges: ScreenContainerProps['edges']; top: string; bottom: string }>([
        { edges: undefined, top: '', bottom: '' },
        { edges: ['top'], top: '47px', bottom: '' },
        { edges: ['bottom'], top: '', bottom: '34px' },
        { edges: ['top', 'bottom'], top: '47px', bottom: '34px' },
      ])('THEN only the edges asked for stay clear of them ($edges)', ({ edges, top, bottom }) => {
        const { style } = renderScreen({ edges });

        expect({ top: style.paddingTop, bottom: style.paddingBottom }).toEqual({ top, bottom });
      });
    });
  });
});

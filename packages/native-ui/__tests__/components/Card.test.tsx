import { screen, fireEvent } from '@testing-library/react';
import { Text } from 'react-native';
import { Card, type CardProps } from '../../src/components/Card';
import { CARD_SIZE } from '../../src/components/card/types';
import { captureTheme, px, renderWithTheme } from '../test-utils';

function renderCard(props: Partial<CardProps> = {}) {
  renderWithTheme(
    <Card testID="card" {...props}>
      <Text>BODY</Text>
    </Card>,
  );

  return screen.getByTestId('card');
}

describe('Card', () => {
  describe('GIVEN a Card wrapping a text child', () => {
    describe('WHEN the component is rendered inside a theme provider', () => {
      it('THEN the child lies on a bordered surface', () => {
        const { colors, components } = captureTheme();

        const card = renderCard();

        expect(card).toHaveTextContent('BODY');
        expect(card).toHaveStyle({
          backgroundColor: colors.surface,
          borderColor: colors.borderLight,
        });
        expect(card.style.borderWidth).toBe(px(components.card.borderWidth));
      });
    });
  });

  describe('GIVEN a Card with renderHeader and renderFooter render props', () => {
    describe('WHEN the component is rendered inside a theme provider', () => {
      it('THEN the body stands between the header and the footer', () => {
        const card = renderCard({
          renderHeader: () => <Text>HEADER</Text>,
          renderFooter: () => <Text>FOOTER</Text>,
        });

        expect(card).toHaveTextContent('HEADERBODYFOOTER');
      });
    });
  });

  describe('GIVEN each Card size', () => {
    describe('WHEN it is rendered', () => {
      it.each(Object.values(CARD_SIZE))('THEN it has the density of its tokens (%s)', (size) => {
        const { padding, radius } = captureTheme().components.card[size];

        expect(renderCard({ size })).toHaveStyle({
          padding: px(padding),
          borderRadius: px(radius),
        });
      });
    });

    describe('WHEN `padded` is false', () => {
      it('THEN the content reaches the edges of the card', () => {
        expect(renderCard({ padded: false }).style.padding).toBe('');
      });
    });
  });

  describe('GIVEN a Card with a mocked onPress callback', () => {
    describe('WHEN the card surface is clicked', () => {
      it('THEN the onPress callback is invoked exactly once', () => {
        const onPress = jest.fn();
        renderCard({ onPress });

        fireEvent.click(screen.getByRole('button'));

        expect(onPress).toHaveBeenCalledTimes(1);
      });
    });
  });
});

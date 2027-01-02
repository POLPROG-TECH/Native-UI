import { Banner } from '../../src/components/Banner';
import { BANNER_VARIANTS } from '../../src/components';
import { mixHex } from '../../src/tokens/colorUtils';
import { captureTheme, renderWithTheme, screen, userEvent } from './test-utils';

describe('Banner (real React Native renderer)', () => {
  describe('GIVEN a banner with a title, an action and a close button', () => {
    describe('WHEN the accessibility tree is queried', () => {
      it('THEN the text is one alert and both buttons stay reachable on their own', async () => {
        const { dismiss } = (await captureTheme()).labels;
        await renderWithTheme(
          <Banner
            variant="error"
            title="Payment failed"
            message="Card declined."
            action={{ label: 'Retry', onPress: () => {} }}
            onDismiss={() => {}}
          />,
        );

        expect(
          screen.getByRole('alert', { name: 'Payment failed. Card declined.' }),
        ).toBeOnTheScreen();
        expect(screen.getByRole('button', { name: 'Retry' })).toBeOnTheScreen();
        expect(screen.getByRole('button', { name: dismiss })).toBeOnTheScreen();
      });
    });

    describe('WHEN the close button is pressed', () => {
      it('THEN onDismiss is called once', async () => {
        const onDismiss = jest.fn();
        const { dismiss } = (await captureTheme()).labels;
        const user = userEvent.setup();
        await renderWithTheme(<Banner message="Saved." onDismiss={onDismiss} />);

        await user.press(screen.getByRole('button', { name: dismiss }));

        expect(onDismiss).toHaveBeenCalledTimes(1);
      });
    });
  });

  describe('GIVEN each value of BANNER_VARIANTS', () => {
    describe('WHEN a banner uses it', () => {
      it.each(Object.values(BANNER_VARIANTS))(
        'THEN %s tints the surface and its edge with its own color',
        async (variant) => {
          const { colors, components } = await captureTheme();
          await renderWithTheme(<Banner variant={variant} message="Saved." testID="banner" />);

          expect(screen.getByTestId('banner')).toHaveStyle({
            backgroundColor: mixHex(colors.surface, colors[variant], components.banner.tintOpacity),
            borderColor: mixHex(
              colors.border,
              colors[variant],
              components.banner.borderTintOpacity,
            ),
          });
        },
      );
    });
  });
});

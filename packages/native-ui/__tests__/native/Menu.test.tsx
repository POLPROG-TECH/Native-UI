import { Button } from '../../src/components/Button';
import { Card } from '../../src/components/Card';
import { Menu, type MenuEntry } from '../../src/components/Menu';
import { Text } from '../../src/primitives/Text';
import { configureHaptics } from '../../src/utils/haptics';
import { createHapticsMock, renderWithTheme, screen, userEvent } from './test-utils';

const ITEMS: ReadonlyArray<MenuEntry> = [
  { id: 'share', label: 'Share', hint: '3 people', onPress: () => {} },
  { id: 'archive', label: 'Archive', disabled: true, onPress: () => {} },
  { id: 'pin', label: 'Pinned', selected: true, onPress: () => {} },
  { id: 'mute', label: 'Muted', selected: false, onPress: () => {} },
];

describe('Menu (real React Native renderer)', () => {
  describe('GIVEN a menu on a button', () => {
    describe('WHEN the button is pressed', () => {
      it('THEN the button is expanded and every row says its name and state', async () => {
        const user = userEvent.setup();
        await renderWithTheme(
          <Menu
            items={ITEMS}
            title="Invoice 2026/11"
            trigger={(props) => <Button title="Actions" {...props} />}
          />,
        );
        expect(screen.getByRole('button', { name: 'Actions' })).toBeCollapsed();

        await user.press(screen.getByRole('button', { name: 'Actions' }));

        expect(screen.getByRole('button', { name: 'Actions' })).toBeExpanded();
        expect(screen.getByRole('header', { name: 'Invoice 2026/11' })).toBeOnTheScreen();
        expect(screen.getByRole('menuitem', { name: 'Share, 3 people' })).toBeEnabled();
        expect(screen.getByRole('menuitem', { name: 'Archive' })).toBeDisabled();
        expect(screen.getByRole('menuitem', { name: 'Pinned' })).toHaveProp('accessibilityState', {
          disabled: false,
          checked: true,
        });
        expect(screen.getByRole('menuitem', { name: 'Muted' })).toHaveProp('accessibilityState', {
          disabled: false,
          checked: false,
        });
      });
    });

    describe('WHEN a row is chosen', () => {
      it('THEN the menu is gone before the action opens another dialog', async () => {
        const calls: string[] = [];
        const user = userEvent.setup();
        await renderWithTheme(
          <Menu
            items={[{ id: 'share', label: 'Share', onPress: () => calls.push('share') }]}
            onVisibleChange={(isVisible) => calls.push(isVisible ? 'open' : 'close')}
            trigger={(props) => <Button title="Actions" {...props} />}
          />,
        );

        await user.press(screen.getByRole('button', { name: 'Actions' }));
        await user.press(screen.getByRole('menuitem', { name: 'Share' }));

        expect(calls).toEqual(['open', 'close', 'share']);
        expect(screen.queryByRole('menuitem')).not.toBeOnTheScreen();
      });
    });
  });

  describe('GIVEN a context menu on a card', () => {
    describe('WHEN the card is held down', () => {
      it('THEN the menu opens with a haptic and the press of the card does not run', async () => {
        const haptics = createHapticsMock();
        configureHaptics(haptics);
        const onPress = jest.fn();
        const user = userEvent.setup();
        await renderWithTheme(
          <Menu
            openOn="longPress"
            items={ITEMS}
            trigger={(props) => (
              <Card testID="invoice" onPress={onPress} {...props}>
                <Text>Invoice 2026/11</Text>
              </Card>
            )}
          />,
        );

        await user.longPress(screen.getByTestId('invoice'));

        expect(screen.getByRole('menuitem', { name: 'Archive' })).toBeOnTheScreen();
        expect(haptics.medium).toHaveBeenCalledTimes(1);
        expect(onPress).not.toHaveBeenCalled();
      });
    });
  });
});

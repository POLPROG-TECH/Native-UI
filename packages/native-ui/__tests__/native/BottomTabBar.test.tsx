import { BottomTabBar } from '../../src/components/BottomTabBar';
import { renderWithTheme, screen, userEvent } from './test-utils';

const ITEMS = [
  { key: 'home', label: 'Home', icon: () => null },
  { key: 'inbox', label: 'Inbox', icon: () => null },
];

describe('BottomTabBar (real React Native renderer)', () => {
  describe('GIVEN a tab bar with "home" active', () => {
    describe('WHEN the accessibility tree is queried', () => {
      it('THEN each item is a tab and only the active one is selected', async () => {
        await renderWithTheme(<BottomTabBar items={ITEMS} activeKey="home" onSelect={() => {}} />);

        expect(screen.getByRole('tab', { name: 'Home' })).toBeSelected();
        expect(screen.getByRole('tab', { name: 'Inbox' })).not.toBeSelected();
      });
    });

    describe('WHEN the user presses another tab', () => {
      it('THEN onSelect receives its key', async () => {
        const onSelect = jest.fn();
        const user = userEvent.setup();
        await renderWithTheme(<BottomTabBar items={ITEMS} activeKey="home" onSelect={onSelect} />);

        await user.press(screen.getByRole('tab', { name: 'Inbox' }));

        expect(onSelect).toHaveBeenCalledWith('inbox');
      });
    });
  });

  describe('GIVEN tabs with badges', () => {
    describe('WHEN the accessibility tree is queried', () => {
      it('THEN the badge is part of the name unless the tab brings its own', async () => {
        await renderWithTheme(
          <BottomTabBar
            items={[
              { key: 'inbox', label: 'Inbox', icon: () => null, badge: 3 },
              {
                key: 'orders',
                label: 'Orders',
                icon: () => null,
                badge: 2,
                accessibilityLabel: 'Orders, 2 unpaid',
              },
            ]}
            activeKey="inbox"
            onSelect={() => {}}
          />,
        );

        expect(screen.getByRole('tab', { name: 'Inbox, 3' })).toBeOnTheScreen();
        expect(screen.getByRole('tab', { name: 'Orders, 2 unpaid' })).toBeOnTheScreen();
      });
    });
  });
});

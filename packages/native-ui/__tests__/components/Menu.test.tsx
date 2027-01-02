import { Platform } from 'react-native';
import { Button } from '../../src/components/Button';
import { Card } from '../../src/components/Card';
import { Menu, type MenuEntry, type MenuProps } from '../../src/components/Menu';
import { SystemIcon } from '../../src/primitives/SystemIcon';
import { configureHaptics } from '../../src/utils/haptics';
import { placeCard } from '../shared/placeCard';
import {
  act,
  captureTheme,
  createHapticsMock,
  fireEvent,
  renderWithTheme,
  screen,
  within,
  WITHOUT_MOTION,
} from '../test-utils';

const share = jest.fn();
const archive = jest.fn();
const remove = jest.fn();

const ITEMS: ReadonlyArray<MenuEntry> = [
  { id: 'share', label: 'Share', hint: '⌘S', onPress: share },
  { id: 'archive', label: 'Archive', disabled: true, onPress: archive },
  {
    id: 'danger',
    items: [{ id: 'delete', label: 'Delete', tone: 'destructive', onPress: remove }],
  },
];

type ButtonMenuProps = Exclude<MenuProps, { openOn: 'longPress' }>;

function ActionsMenu(props: Partial<ButtonMenuProps>) {
  return (
    <Menu
      items={ITEMS}
      trigger={(trigger) => <Button title="Actions" {...trigger} />}
      testID="actions"
      {...props}
    />
  );
}

function CardMenu() {
  return (
    <Menu
      openOn="longPress"
      items={ITEMS}
      trigger={(trigger) => (
        <Card testID="invoice" {...trigger}>
          {null}
        </Card>
      )}
      testID="actions"
    />
  );
}

function open(props: Partial<ButtonMenuProps> = {}) {
  renderWithTheme(<ActionsMenu {...props} />, WITHOUT_MOTION);
  fireEvent.click(screen.getByRole('button', { name: 'Actions' }));
}

function row(name: string | RegExp) {
  return screen.getByRole('menuitem', { name });
}

function press(key: string, options: object = {}) {
  return fireEvent.keyDown(document.activeElement ?? document.body, { key, ...options });
}

describe('Menu', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    configureHaptics(createHapticsMock());
  });

  afterEach(() => {
    Platform.OS = 'ios';
  });

  describe('GIVEN a menu on a button', () => {
    describe('WHEN the button is pressed', () => {
      it('THEN the rows are menu items of a menu', () => {
        open();

        expect(
          within(screen.getByRole('menu')).getByRole('menuitem', { name: 'Share, ⌘S' }),
        ).toBeInTheDocument();
        expect(row('Archive')).toHaveAttribute('aria-disabled', 'true');
        expect(row('Delete')).toBeInTheDocument();
      });
    });

    describe('WHEN a row is chosen', () => {
      it('THEN the menu closes before the action runs', () => {
        const calls: string[] = [];
        const haptics = createHapticsMock();
        configureHaptics(haptics);
        open({
          items: [{ id: 'share', label: 'Share', onPress: () => calls.push('share') }],
          onVisibleChange: (isVisible) => calls.push(isVisible ? 'open' : 'close'),
        });

        fireEvent.click(row('Share'));

        expect(calls).toEqual(['open', 'close', 'share']);
        expect(screen.queryByRole('menu')).not.toBeInTheDocument();
        expect(haptics.light).toHaveBeenCalled();
      });
    });

    describe('WHEN a disabled row is pressed', () => {
      it('THEN nothing happens', () => {
        open();

        fireEvent.click(row('Archive'));

        expect(archive).not.toHaveBeenCalled();
        expect(screen.getByRole('menu')).toBeInTheDocument();
      });
    });

    describe('WHEN a row is pressed twice while the menu leaves', () => {
      it('THEN its action runs once', () => {
        Platform.OS = 'web';
        renderWithTheme(<ActionsMenu />);
        fireEvent.click(screen.getByRole('button', { name: 'Actions' }));
        const target = row(/Share/);

        fireEvent.click(target);
        fireEvent.click(target);

        expect(share).toHaveBeenCalledTimes(1);
      });
    });

    describe('WHEN it has a title', () => {
      it('THEN the title is a header above the rows and names the dialog', () => {
        Platform.OS = 'web';
        open({ title: 'Invoice 2026/11' });

        expect(screen.getByText('Invoice 2026/11')).toHaveAttribute('aria-level');
        expect(screen.getByRole('menu')).not.toHaveTextContent('Invoice 2026/11');
        expect(screen.getByRole('dialog', { name: 'Invoice 2026/11' })).toBeInTheDocument();
      });
    });

    describe('WHEN a row is destructive', () => {
      it('THEN its text has the readable error color', () => {
        open();

        expect(screen.getByText('Delete')).toHaveStyle({ color: captureTheme().colors.errorText });
      });
    });
  });

  describe('GIVEN rows with icons and check marks', () => {
    const items: ReadonlyArray<MenuEntry> = [
      {
        id: 'name',
        label: 'Name',
        selected: true,
        icon: (props) => <SystemIcon name="info" {...props} />,
        onPress: () => {},
      },
      { id: 'date', label: 'Date', selected: false, onPress: () => {} },
    ];

    describe('WHEN the menu is open on a phone', () => {
      it('THEN each row says whether it is checked', () => {
        open({ items });

        expect(row('Name')).toHaveAttribute('aria-checked', 'true');
        expect(row('Date')).toHaveAttribute('aria-checked', 'false');
      });
    });

    describe('WHEN the menu is open in a browser', () => {
      it('THEN the rows are menu items with a check box', () => {
        Platform.OS = 'web';
        open({ items });

        expect(screen.getByRole('menuitemcheckbox', { name: 'Name' })).toBeChecked();
        expect(screen.getByRole('menuitemcheckbox', { name: 'Date' })).not.toBeChecked();
      });
    });

    describe('WHEN only one row has an icon', () => {
      it('THEN the others keep the same column free, so the texts line up', () => {
        open({ items });

        const columns = (name: string) => row(name).lastElementChild?.childElementCount;

        expect(columns('Date')).toBe(columns('Name'));
      });
    });
  });

  describe('GIVEN sections in a browser', () => {
    describe('WHEN a section has a title', () => {
      it('THEN it is a group with that name', () => {
        Platform.OS = 'web';
        open({
          items: [
            {
              id: 'view',
              title: 'View',
              items: [{ id: 'grid', label: 'Grid', onPress: () => {} }],
            },
          ],
        });

        expect(
          within(screen.getByRole('group', { name: 'View' })).getByRole('menuitem', {
            name: 'Grid',
          }),
        ).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN an open menu and a keyboard', () => {
    beforeEach(() => {
      Platform.OS = 'web';
    });

    /** The dialog of a browser does it, and after a key the row is highlighted as well. */
    const focusFirst = () => {
      press('Shift');
      act(() => row(/Share/).focus());
    };

    describe('WHEN the menu has just opened', () => {
      it('THEN only the first row that can be used is a stop for the focus', () => {
        open({
          items: [
            { id: 'a', label: 'Archive', disabled: true, onPress: archive },
            { id: 'b', label: 'Share', onPress: share },
            { id: 'c', label: 'Delete', onPress: remove },
          ],
        });

        expect(
          ['Archive', 'Share', 'Delete'].map((name) => row(name).getAttribute('tabindex')),
        ).toEqual(['-1', '0', '-1']);
      });
    });

    describe('WHEN the arrows, Home and End are pressed', () => {
      it('THEN the focus goes through the rows and around the disabled one', () => {
        open();
        focusFirst();

        press('ArrowDown');
        press('ArrowDown');
        expect(row(/Share/)).toHaveFocus();

        press('End');
        expect(row('Delete')).toHaveFocus();

        press('Home');
        expect(row(/Share/)).toHaveFocus();

        press('ArrowUp');
        expect(row('Delete')).toHaveFocus();
      });
    });

    describe('WHEN the mouse has opened the menu and an arrow is pressed', () => {
      it('THEN the first row is highlighted', () => {
        open();
        fireEvent.pointerDown(document.body);
        act(() => row(/Share/).focus());

        press('ArrowDown');

        expect(row(/Share/)).toHaveFocus();
      });
    });

    describe('WHEN the first letter of a label is typed', () => {
      it('THEN that row has the focus', () => {
        open();
        focusFirst();

        press('d');

        expect(row('Delete')).toHaveFocus();
      });
    });

    describe.each(['Enter', ' '])('WHEN "%s" is pressed on a row', (key) => {
      it('THEN its action runs', () => {
        open();
        focusFirst();
        press('End');

        press(key);

        expect(remove).toHaveBeenCalledTimes(1);
        expect(screen.queryByRole('menu')).not.toBeInTheDocument();
      });
    });

    describe('WHEN Enter is pressed before any other key', () => {
      it('THEN the row with the focus is chosen', () => {
        open();
        focusFirst();

        press('Enter');

        expect(share).toHaveBeenCalledTimes(1);
      });
    });

    describe('WHEN the key that opened the menu is still held down', () => {
      it('THEN nothing is chosen', () => {
        open();
        focusFirst();

        press('Enter', { repeat: true });

        expect(share).not.toHaveBeenCalled();
        expect(screen.getByRole('menu')).toBeInTheDocument();
      });
    });

    describe('WHEN Enter is pressed while no row is highlighted', () => {
      it('THEN nothing is chosen', () => {
        open();
        act(() => screen.getByRole('menu').focus());

        press('Enter');

        expect(screen.getByRole('menu')).toBeInTheDocument();
      });
    });

    describe('WHEN Tab is pressed', () => {
      it('THEN the menu closes', () => {
        open();
        focusFirst();

        press('Tab');

        expect(screen.queryByRole('menu')).not.toBeInTheDocument();
      });
    });

    describe('WHEN a shortcut of the browser or an unknown key is pressed', () => {
      it('THEN the menu leaves it alone', () => {
        open();
        focusFirst();

        expect(press('d', { metaKey: true })).toBe(true);
        expect(press('F5')).toBe(true);
        expect(press('Escape')).toBe(true);
        expect(row(/Share/)).toHaveFocus();
      });
    });
  });

  describe('GIVEN a menu held open by a long press', () => {
    describe('WHEN the pointer opens it with the right button', () => {
      it('THEN the card lies at the pointer and the menu of the browser stays away', () => {
        Platform.OS = 'web';
        renderWithTheme(<CardMenu />, WITHOUT_MOTION);

        const isBrowserMenuShown = fireEvent.contextMenu(screen.getByTestId('invoice'), {
          clientX: 90,
          clientY: 210,
        });
        placeCard({ testID: 'actions', trigger: {}, card: { width: 200, height: 120 } });

        expect(isBrowserMenuShown).toBe(false);
        expect(screen.getByTestId('actions')).toHaveStyle({ left: '90px', top: '210px' });
      });
    });

    describe('WHEN it is rendered on a phone', () => {
      it('THEN a right click means nothing', () => {
        renderWithTheme(<CardMenu />);

        fireEvent.contextMenu(screen.getByTestId('invoice'));

        expect(screen.queryByRole('menu')).not.toBeInTheDocument();
      });
    });
  });
});

import { AccessibilityInfo, Text } from 'react-native';
import {
  SWIPE_ACTION_TONE,
  SwipeableRow,
  type SwipeAction,
  type SwipeActionTone,
} from '../../src/components/SwipeableRow';
import type { Theme } from '../../src/theme/types';
import { typedKeys } from '../../src/utils/typedKeys';
import { defined } from '../shared/defined';
import { layOut } from '../shared/layOut';
import {
  act,
  animatedStyleMock,
  captureTheme,
  fireEvent,
  renderWithTheme,
  screen,
  settledStyles,
  settledTransforms,
} from '../test-utils';

const ROW_WIDTH = 400;

type Look = [fill: string, ink: string];

const looksOf = ({ colors }: Theme): Record<SwipeActionTone, Look> => ({
  neutral: [colors.inverseSurface, colors.onInverseSurface],
  primary: [colors.primary, colors.onPrimary],
  success: [colors.success, colors.onSuccess],
  warning: [colors.warning, colors.onWarning],
  danger: [colors.error, colors.onError],
});

function mount(
  actions: ReadonlyArray<SwipeAction>,
  leadingActions: ReadonlyArray<SwipeAction> = [],
) {
  renderWithTheme(
    <SwipeableRow leadingActions={leadingActions} trailingActions={actions} testID="row">
      <Text>Invoice</Text>
    </SwipeableRow>,
  );
  layOut(screen.getByTestId('row'), { width: ROW_WIDTH, height: 60 });
}

const archive: SwipeAction = { id: 'archive', label: 'Archive', onPress: () => {} };
const remove: SwipeAction = { id: 'delete', label: 'Delete', onPress: () => {} };
const read: SwipeAction = { id: 'read', label: 'Read', onPress: () => {} };

/** Only an open row has it: a tap on it closes the row. */
const coverOf = (text: string) => screen.getByText(text).nextElementSibling;

/** Where the surface of the row stands after what `change` does. */
function surfaceAfter(change: () => void) {
  animatedStyleMock().mockClear();
  act(change);

  return settledTransforms();
}

describe('The actions of a SwipeableRow', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    animatedStyleMock().mockClear();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  describe('GIVEN an action of every tone', () => {
    describe.each(typedKeys(SWIPE_ACTION_TONE))('WHEN the "%s" one is drawn', (tone) => {
      it('THEN its text and icon have the ink that belongs to its fill', () => {
        const theme = captureTheme();
        const [fill, ink] = looksOf(theme)[tone];
        const icon = jest.fn(() => null);

        mount([{ ...archive, tone, icon }]);

        const button = screen.getByRole('button', { name: 'Archive' });

        expect(button.parentElement).toHaveStyle({ backgroundColor: fill });
        expect(screen.getByText('Archive')).toHaveStyle({ color: ink });
        expect(icon).toHaveBeenCalledWith({
          color: ink,
          size: theme.components.swipeableRow.iconSize,
        });
      });
    });
  });

  describe('GIVEN a closed row and a keyboard', () => {
    const open = -2 * captureTheme().components.swipeableRow.actionWidth;

    describe('WHEN the focus reaches a hidden action and goes on', () => {
      it('THEN the row opens to show it, and closes behind the focus', () => {
        mount([archive, remove]);
        const button = screen.getByRole('button', { name: 'Delete' });

        expect(surfaceAfter(() => fireEvent.focus(button))).toContainEqual([{ translateX: open }]);

        const closed = surfaceAfter(() => {
          fireEvent.blur(button);
          jest.runAllTimers();
        });

        expect(closed).toContainEqual([{ translateX: 0 }]);
      });
    });

    describe('WHEN the focus moves from one action to the next', () => {
      it('THEN the row stays open', () => {
        mount([archive, remove]);
        const [first, second] = screen.getAllByRole('button');

        fireEvent.focus(defined(first, 'the first action'));

        act(() => {
          fireEvent.blur(defined(first, 'the first action'));
          fireEvent.focus(defined(second, 'the second action'));
          jest.runAllTimers();
        });

        expect(coverOf('Invoice')).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a closed row', () => {
    const { actionWidth } = captureTheme().components.swipeableRow;
    const actionAt = (translateX: number, opacity: number) => ({
      opacity,
      transform: [{ translateX }],
    });

    /** The actions as they are once it is known whether a screen reader runs. */
    const drawnWith = async (isScreenReaderEnabled: boolean) => {
      jest
        .spyOn(AccessibilityInfo, 'isScreenReaderEnabled')
        .mockResolvedValue(isScreenReaderEnabled);
      mount([archive, remove], [read]);
      await act(async () => {});

      return settledStyles();
    };

    afterEach(() => {
      jest.restoreAllMocks();
    });

    describe('WHEN no screen reader runs', () => {
      it('THEN its actions are out of sight', async () => {
        const styles = await drawnWith(false);

        expect(styles).toContainEqual(actionAt(ROW_WIDTH, 0));
        expect(styles).not.toContainEqual(expect.objectContaining({ opacity: 1 }));
      });
    });

    describe('WHEN a screen reader runs, which passes over what is transparent', () => {
      it('THEN every action waits in its open place under the row', async () => {
        const styles = await drawnWith(true);

        expect(styles).toContainEqual(actionAt(ROW_WIDTH - 2 * actionWidth, 0.02));
        expect(styles).toContainEqual(actionAt(ROW_WIDTH - actionWidth, 0.02));
      });

      it('THEN each is shorter than the one before, which is the order Android reads in', async () => {
        await drawnWith(true);
        const gaps = ['Read', 'Archive', 'Delete'].map((name) => {
          const button = screen.getByRole('button', { name });

          return parseFloat(defined(button.parentElement, 'the action').style.bottom);
        });

        expect(gaps).toEqual([0.5, 1, 1.5]);
      });
    });
  });

  describe('GIVEN an open row', () => {
    describe('WHEN the row itself is tapped', () => {
      it('THEN it closes', () => {
        mount([archive, remove]);
        fireEvent.focus(screen.getByRole('button', { name: 'Delete' }));
        const cover = defined(coverOf('Invoice'), 'the cover');

        expect(surfaceAfter(() => fireEvent.click(cover))).toContainEqual([{ translateX: 0 }]);
        expect(cover).not.toBeInTheDocument();
      });
    });
  });
});

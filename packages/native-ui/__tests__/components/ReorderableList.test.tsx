import { useState } from 'react';
import { Platform } from 'react-native';
import { ReorderableList, type ReorderableListProps } from '../../src/components/ReorderableList';
import { ListItem } from '../../src/components/ListItem';
import { configureHaptics } from '../../src/utils/haptics';
import { layOut } from '../shared/layOut';
import { captureResponder, type CapturedResponder } from '../shared/panResponder';
import { act, createHapticsMock, fireEvent, renderWithTheme, screen } from '../test-utils';

const ROW_HEIGHT = 50;
const NAMES = ['Daily', 'Savings', 'Travel'];

type Options = Partial<Pick<ReorderableListProps<string>, 'disabled' | 'haptic'>> & {
  keepsOrder?: boolean;
};

function mount({ keepsOrder = true, ...options }: Options = {}) {
  const onReorder = jest.fn();

  function Accounts() {
    const [names, setNames] = useState(NAMES);

    return (
      <ReorderableList
        {...options}
        data={names}
        keyExtractor={(name) => name}
        itemLabel={(name) => name}
        renderItem={(name, { handle, isLifted }) => (
          <ListItem title={isLifted ? `${name} in the hand` : name} trailing={handle} />
        )}
        onReorder={(next, move) => {
          onReorder(next, move);

          if (keepsOrder) {
            setNames(next);
          }
        }}
      />
    );
  }

  const responder = captureResponder();

  renderWithTheme(<Accounts />);
  screen.getAllByRole('listitem').forEach((row) => layOut(row, { height: ROW_HEIGHT }));

  return { onReorder, responder };
}

const order = () =>
  screen
    .getAllByRole('button')
    .map((handle) => (handle.getAttribute('aria-label') ?? '').replace('Reorder ', ''));

/** The newest responder belongs to the last row. */
function dragLastRow({ fire }: CapturedResponder, dy: number, end: 'Release' | 'Terminate') {
  act(() => {
    fire('onPanResponderGrant');
  });
  act(() => {
    fire('onPanResponderMove', { dy });
  });

  const isHeld = screen.queryByText('Travel in the hand') !== null;

  act(() => {
    fire(`onPanResponder${end}`, { dy });
  });

  return isHeld;
}

describe('ReorderableList', () => {
  beforeEach(() => {
    configureHaptics(createHapticsMock());
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('GIVEN a measured list', () => {
    describe('WHEN a finger carries the last row to the top and lets it go', () => {
      it('THEN the new order is reported once, at the end', () => {
        const haptics = createHapticsMock();
        configureHaptics(haptics);
        const { onReorder, responder } = mount();

        const isHeld = dragLastRow(responder, -140, 'Release');

        expect(isHeld).toBe(true);
        expect(haptics.selection).toHaveBeenCalledTimes(1);
        expect(onReorder).toHaveBeenCalledTimes(1);
        expect(onReorder).toHaveBeenCalledWith(['Travel', 'Daily', 'Savings'], { from: 2, to: 0 });
        expect(order()).toEqual(['Travel', 'Daily', 'Savings']);
        expect(screen.queryByText('Travel in the hand')).not.toBeInTheDocument();
      });
    });

    describe('WHEN the row is let go where it was', () => {
      it('THEN nothing is reported', () => {
        const { onReorder, responder } = mount();

        dragLastRow(responder, -10, 'Release');

        expect(onReorder).not.toHaveBeenCalled();
      });
    });

    describe('WHEN the system takes the touch away', () => {
      it('THEN the order stays', () => {
        const { onReorder, responder } = mount();

        dragLastRow(responder, -140, 'Terminate');

        expect(onReorder).not.toHaveBeenCalled();
        expect(order()).toEqual(NAMES);
      });
    });

    describe('WHEN haptics are turned off', () => {
      it('THEN passing another row is not felt', () => {
        const haptics = createHapticsMock();
        configureHaptics(haptics);
        const { responder } = mount({ haptic: false });

        dragLastRow(responder, -140, 'Release');

        expect(haptics.selection).not.toHaveBeenCalled();
      });
    });
  });

  describe('GIVEN an app that does not keep the new order', () => {
    describe('WHEN a row is moved', () => {
      it('THEN the rows stay as the data says', () => {
        const { onReorder, responder } = mount({ keepsOrder: false });

        dragLastRow(responder, -140, 'Release');

        expect(onReorder).toHaveBeenCalledTimes(1);
        expect(order()).toEqual(NAMES);
      });
    });
  });

  describe('GIVEN a focused handle in a browser', () => {
    beforeEach(() => {
      jest.replaceProperty(Platform, 'OS', 'web');
    });

    describe('WHEN an arrow key is pressed', () => {
      it('THEN the row goes one place on and its new place is read out', () => {
        const { onReorder } = mount();

        fireEvent.keyDown(screen.getByRole('button', { name: 'Reorder Savings' }), {
          key: 'ArrowDown',
        });

        expect(onReorder).toHaveBeenCalledWith(['Daily', 'Travel', 'Savings'], { from: 1, to: 2 });
        expect(screen.getByText('Savings, position 3 of 3')).toBeInTheDocument();
      });
    });

    describe('WHEN the row cannot go further, or another key is pressed', () => {
      it('THEN nothing happens', () => {
        const { onReorder } = mount();
        const first = screen.getByRole('button', { name: 'Reorder Daily' });

        fireEvent.keyDown(first, { key: 'ArrowUp' });
        fireEvent.keyDown(first, { key: 'Enter' });

        expect(onReorder).not.toHaveBeenCalled();
      });
    });
  });

  describe('GIVEN a disabled list', () => {
    describe('WHEN its handles are read', () => {
      it('THEN they are disabled and no finger moves a row', () => {
        const { responder } = mount({ disabled: true });

        expect(screen.getByRole('button', { name: 'Reorder Daily' })).toHaveAttribute(
          'aria-disabled',
          'true',
        );
        expect(responder.fire('onStartShouldSetPanResponder')).toBe(false);
      });
    });
  });
});

import type { ReactNode } from 'react';
import { act, renderHook } from '@testing-library/react';
import { Platform } from 'react-native';
import type { MenuItem } from '../../src/components/menu/types';
import { useMenuCursor } from '../../src/components/menu/useMenuCursor';
import { useMenuRow } from '../../src/components/menu/useMenuRow';
import { PopoverSpotContext, type PopoverSpot } from '../../src/components/popover/PopoverContext';
import { POPOVER_PLACEMENT } from '../../src/components/popover/types';
import { NativeUIProvider } from '../../src/theme';
import { defined } from '../test-utils';

const ITEMS: ReadonlyArray<MenuItem> = ['Share', 'Delete'].map((label) => ({
  id: label,
  label,
  onPress: () => {},
}));

const PLACED = { placement: POPOVER_PLACEMENT.bottom, isPlaced: true };

function renderRows(spot: PopoverSpot = PLACED) {
  const wrapper = ({ children }: { children: ReactNode }) => (
    <NativeUIProvider>
      <PopoverSpotContext.Provider value={spot}>{children}</PopoverSpotContext.Provider>
    </NativeUIProvider>
  );

  const { result } = renderHook(
    () => {
      const { cursor, menuProps } = useMenuCursor({
        items: ITEMS,
        onSelect: () => {},
        onClose: () => {},
      });

      return { menuProps, rows: [useMenuRow(0, cursor), useMenuRow(1, cursor)] };
    },
    { wrapper },
  );

  return {
    menuProps: () => result.current.menuProps,
    row: (index: number) => defined(result.current.rows[index]),
    highlighted: () => result.current.rows.map(({ isHighlighted }) => isHighlighted),
  };
}

describe('useMenuRow', () => {
  afterEach(() => {
    Platform.OS = 'ios';
  });

  describe('GIVEN a mouse over a menu', () => {
    describe('WHEN it goes from one row to the next', () => {
      it('THEN one row at a time is highlighted, whatever the order of the events', () => {
        const { row, highlighted } = renderRows();

        act(() => row(0).rowProps.onHoverIn());
        expect(highlighted()).toEqual([true, false]);

        act(() => row(1).rowProps.onHoverIn());
        act(() => row(0).rowProps.onHoverOut());
        expect(highlighted()).toEqual([false, true]);

        act(() => row(1).rowProps.onHoverOut());
        expect(highlighted()).toEqual([false, false]);
      });
    });

    describe('WHEN it enters a row', () => {
      it('THEN the menu takes the focus from the row the keyboard was on, without a jump', () => {
        const { row, menuProps } = renderRows();
        const focus = jest.fn();
        menuProps().ref({ focus });

        act(() => row(0).rowProps.onHoverIn());

        expect(focus).toHaveBeenCalledWith({ preventScroll: true });
      });
    });
  });

  describe('GIVEN a mouse that rests where the card is measured', () => {
    describe('WHEN the card has no place yet', () => {
      it('THEN no row is highlighted', () => {
        const { row, highlighted } = renderRows({ ...PLACED, isPlaced: false });

        act(() => row(0).rowProps.onHoverIn());

        expect(highlighted()).toEqual([false, false]);
      });
    });
  });

  describe('GIVEN a finger on a row', () => {
    describe('WHEN it presses and lets go', () => {
      it('THEN the row is highlighted in between', () => {
        const { row, highlighted } = renderRows();

        act(() => row(1).rowProps.onPressIn());
        expect(highlighted()).toEqual([false, true]);

        act(() => row(1).rowProps.onPressOut());
        expect(highlighted()).toEqual([false, false]);
      });
    });
  });

  describe('GIVEN a phone', () => {
    describe('WHEN the menu is rendered', () => {
      it('THEN it gets nothing that only a browser knows', () => {
        const { row, menuProps } = renderRows();

        expect(menuProps()).toEqual({ ref: expect.any(Function) });
        expect(row(0).rowProps).not.toHaveProperty('tabIndex');
      });
    });
  });
});

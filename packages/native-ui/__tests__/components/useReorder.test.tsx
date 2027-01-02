import type { ReactNode } from 'react';
import { toRows } from '../../src/components/animatedList/listRows';
import { useReorder } from '../../src/components/reorderableList/useReorder';
import { CARRY_EVENT, type CarryMessage } from '../../src/components/reorderableList/useRowDrag';
import { NativeUIProvider } from '../../src/theme';
import { act, defined, renderHook } from '../test-utils';

const NAMES = ['Daily', 'Savings', 'Travel'];
const keyOf = (name: string) => name;

function setup() {
  const onReorder = jest.fn();
  const wrapper = ({ children }: { children: ReactNode }) => (
    <NativeUIProvider>{children}</NativeUIProvider>
  );
  const rowsOf = (data: string[]) => toRows(data, keyOf);
  const { result, rerender } = renderHook(
    ({ data, isLeaving }: { data: string[]; isLeaving: boolean }) =>
      useReorder(
        { data, keyExtractor: keyOf, itemLabel: keyOf, renderItem: keyOf, onReorder },
        rowsOf(data).map((row) => ({ ...row, isLeaving: isLeaving && row.key === 'Travel' })),
      ),
    { wrapper, initialProps: { data: NAMES, isLeaving: false } },
  );

  return {
    onReorder,
    carried: () => result.current.carriedKey,
    order: () => result.current.order.map(({ key }) => key),
    refresh: (data: string[], isLeaving = false) => rerender({ data, isLeaving }),
    /** The list tells the newest row of that name. */
    carry: (data: string[], message: CarryMessage, isLeaving = false) => {
      const row = defined(
        rowsOf(data).find(({ key }) => key === 'Travel'),
        'the carried row',
      );

      act(() => result.current.onCarry({ ...row, isLeaving }, message));
    },
  };
}

const MOVED = { event: CARRY_EVENT.moved, to: 0 };
const DROPPED = { event: CARRY_EVENT.dropped, to: 0 };

describe('useReorder', () => {
  describe('GIVEN a row that is carried to the top', () => {
    describe('WHEN the data gets a new row above it', () => {
      it('THEN the carried row still makes way, and it is the one that moves', () => {
        const { carry, refresh, order, onReorder } = setup();
        const longer = ['Rent', ...NAMES];

        carry(NAMES, MOVED);
        refresh(longer);

        expect(order()).toEqual(['Travel', 'Rent', 'Daily', 'Savings']);

        carry(longer, DROPPED);

        expect(onReorder).toHaveBeenCalledWith(['Travel', 'Rent', 'Daily', 'Savings'], {
          from: 3,
          to: 0,
        });
      });
    });

    describe('WHEN the data loses it', () => {
      it('THEN no other row takes its place, also when it is let go after that', () => {
        const { carry, refresh, order, onReorder } = setup();
        const without = ['Daily', 'Savings', 'Rent'];

        carry(NAMES, MOVED);
        refresh(without);

        expect(order()).toEqual(without);

        carry(NAMES, DROPPED, true);

        expect(onReorder).not.toHaveBeenCalled();
      });

      it('THEN it is not in the hand any more when the data brings it back', () => {
        const { carry, refresh, carried, order } = setup();

        carry(NAMES, MOVED);
        refresh(NAMES, true);

        expect(carried()).toBeNull();

        refresh(NAMES);

        expect(order()).toEqual(NAMES);
      });
    });
  });
});

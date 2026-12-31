import { PIN_CELL_STATE, pinCellState } from '../../src/components/pinInput/pinValue';

describe('pinCellState', () => {
  describe('GIVEN a focused field with one of four digits entered', () => {
    describe('WHEN the cell states are computed', () => {
      it('THEN the first is filled, the second active and the rest empty', () => {
        const states = [0, 1, 2, 3].map((index) =>
          pinCellState(index, { value: '7', length: 4, focused: true }),
        );

        expect(states).toEqual([
          PIN_CELL_STATE.filled,
          PIN_CELL_STATE.active,
          PIN_CELL_STATE.empty,
          PIN_CELL_STATE.empty,
        ]);
      });
    });
  });

  describe('GIVEN a focused field with every digit entered', () => {
    describe('WHEN the last cell state is computed', () => {
      it('THEN the last cell stays active', () => {
        expect(pinCellState(3, { value: '1234', length: 4, focused: true })).toBe(
          PIN_CELL_STATE.active,
        );
      });
    });
  });

  describe('GIVEN a field without focus', () => {
    describe('WHEN the cell states are computed', () => {
      it('THEN no cell is active', () => {
        const states = [0, 1].map((index) =>
          pinCellState(index, { value: '7', length: 2, focused: false }),
        );

        expect(states).toEqual([PIN_CELL_STATE.filled, PIN_CELL_STATE.empty]);
      });
    });
  });
});

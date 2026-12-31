import { toAsciiDigits } from '../../utils/digits';

const NON_DIGITS = /\D/g;

export function sanitizePin(text: string, length: number): string {
  return toAsciiDigits(text).replace(NON_DIGITS, '').slice(0, length);
}

export const PIN_CELL_STATE = {
  empty: 'empty',
  filled: 'filled',
  active: 'active',
} as const;

export type PinCellState = (typeof PIN_CELL_STATE)[keyof typeof PIN_CELL_STATE];

interface PinFieldState {
  value: string;
  length: number;
  focused: boolean;
}

export function pinCellState(index: number, field: PinFieldState): PinCellState {
  const { value, length, focused } = field;
  const nextIndex = Math.min(value.length, length - 1);

  if (focused && index === nextIndex) {
    return PIN_CELL_STATE.active;
  }

  return index < value.length ? PIN_CELL_STATE.filled : PIN_CELL_STATE.empty;
}

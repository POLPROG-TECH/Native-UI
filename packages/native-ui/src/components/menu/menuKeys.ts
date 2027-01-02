import type { MenuItem } from './types';

export const MENU_KEY = {
  down: 'ArrowDown',
  up: 'ArrowUp',
  first: 'Home',
  last: 'End',
  enter: 'Enter',
  space: ' ',
  tab: 'Tab',
} as const;

const STEP = { forward: 1, backward: -1 } as const;

type Step = (typeof STEP)[keyof typeof STEP];

type Rows = ReadonlyArray<Pick<MenuItem, 'disabled'>>;

/** Goes on at the other end and steps over disabled rows. `null` when no row can be used. */
function enabledFrom(rows: Rows, start: number, step: Step): number | null {
  for (let passed = 0; passed < rows.length; passed += 1) {
    const index = (start + step * passed + rows.length * 2) % rows.length;

    if (rows[index]?.disabled !== true) {
      return index;
    }
  }

  return null;
}

export function firstEnabled(rows: Rows): number | null {
  return enabledFrom(rows, 0, STEP.forward);
}

function lastEnabled(rows: Rows): number | null {
  return enabledFrom(rows, rows.length - 1, STEP.backward);
}

/** @param current The highlighted row, or `null` while there is none. */
export function rowForKey(key: string, rows: Rows, current: number | null): number | null {
  switch (key) {
    case MENU_KEY.down:
      return current === null ? firstEnabled(rows) : enabledFrom(rows, current + 1, STEP.forward);
    case MENU_KEY.up:
      return current === null ? lastEnabled(rows) : enabledFrom(rows, current - 1, STEP.backward);
    case MENU_KEY.first:
      return firstEnabled(rows);
    case MENU_KEY.last:
      return lastEnabled(rows);
    default:
      return null;
  }
}

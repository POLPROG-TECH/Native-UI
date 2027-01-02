export const MOVE_ACTION = { up: 'moveUp', down: 'moveDown' } as const;

const STEP_BY_KEY: Partial<Record<string, number>> = { ArrowUp: -1, ArrowDown: 1 };

const STEP_BY_ACTION: Partial<Record<string, number>> = {
  [MOVE_ACTION.up]: -1,
  [MOVE_ACTION.down]: 1,
};

/** In the form of `aria-keyshortcuts`. */
export const MOVE_KEYS = Object.keys(STEP_BY_KEY).join(' ');

export function stepForKey(key: string): number {
  return STEP_BY_KEY[key] ?? 0;
}

export function stepForAction(name: string): number {
  return STEP_BY_ACTION[name] ?? 0;
}

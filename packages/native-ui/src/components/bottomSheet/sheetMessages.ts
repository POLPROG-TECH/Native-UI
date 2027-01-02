import type { Tell } from '../../gestures/types';

export const SHEET_EVENT = {
  held: 'held',
  /** The finger went past the point where letting go closes the sheet, or came back. */
  threshold: 'threshold',
  snapped: 'snapped',
  /** The drag was taken away, or the finger only rested. */
  cancelled: 'cancelled',
  dismissed: 'dismissed',
} as const;

type SimpleEvent = Exclude<(typeof SHEET_EVENT)[keyof typeof SHEET_EVENT], 'snapped'>;

/** What a drag tells React. */
export type SheetMessage =
  { event: SimpleEvent } | { event: typeof SHEET_EVENT.snapped; index: number };

export type SheetTell = Tell<SheetMessage>;

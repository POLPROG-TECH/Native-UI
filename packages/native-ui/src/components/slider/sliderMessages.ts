export const SLIDER_EVENT = {
  held: 'held',
  released: 'released',
  changed: 'changed',
  completed: 'completed',
} as const;

/** What a drag tells React. */
export type SliderMessage =
  | { event: typeof SLIDER_EVENT.held | typeof SLIDER_EVENT.released }
  | { event: typeof SLIDER_EVENT.changed | typeof SLIDER_EVENT.completed; value: number };

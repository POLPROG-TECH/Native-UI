import { middle } from './device.mjs';

const DRAG_MS = 1200;
/** Long enough for a sheet to come up and for every spring to come to rest. */
const REST_MS = 1000;

const START = 'perf-start';

const along = ({ left, right }, share) => Math.round(left + (right - left) * share);

const across = (box, from, to) => ({
  from: [along(box, from), middle(box.top, box.bottom)],
  to: [along(box, to), middle(box.top, box.bottom)],
  durationMs: DRAG_MS,
});

const upOrDown = (box, distance) => ({
  from: [middle(box.left, box.right), middle(box.top, box.bottom)],
  to: [middle(box.left, box.right), middle(box.top, box.bottom) + distance],
  durationMs: DRAG_MS,
});

/**
 * What a finger does in every scene of `src/performance/scenes.tsx`. `target` is an id
 * or a label on the screen, `undo` brings the scene back for the next round and
 * `startsAgain` draws it anew.
 */
export const SCENES = [
  {
    id: 'sheet',
    open: START,
    target: 'Resize',
    move: (box) => upOrDown(box, -800),
    undo: (device) => device.back(),
  },
  {
    id: 'slider',
    target: 'perf-slider',
    move: (box) => across(box, 0.2, 0.9),
    undo: (device, box) => device.drag({ ...across(box, 0.9, 0.2), durationMs: 300 }),
  },
  {
    id: 'swipe',
    target: 'perf-swipe',
    move: (box) => across(box, 0.8, 0.45),
    undo: (device, box) => device.drag({ ...across(box, 0.3, 0.8), durationMs: 300 }),
  },
  {
    id: 'reorder',
    target: 'Reorder Daily',
    move: (box) => upOrDown(box, 480),
    startsAgain: true,
  },
  {
    id: 'list',
    target: START,
    press: true,
  },
];

/** The finger moves a little before a drag begins. */
const DRAWN_SHARE = 0.85;
/** A move the app makes by itself is shorter than a drag. */
const LEAST_MOVE_MS = 300;

export const leastMs = ({ press }) => (press ? LEAST_MOVE_MS : DRAG_MS * DRAWN_SHARE);

export { REST_MS };

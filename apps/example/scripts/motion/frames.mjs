const NANOSECONDS_PER_MS = 1e6;
const MS_PER_SECOND = 1000;
const PROFILE_MARK = '---PROFILEDATA---';
const COLUMN = { flags: 'Flags', start: 'IntendedVsync', end: 'FrameCompleted' };
/** Android marks frames that waited for a window or a layout; they say nothing about motion. */
const ORDINARY_FRAME = 0;

function readBlock(block) {
  const [header, ...rows] = block.trim().split('\n');
  const names = header.split(',');
  const at = (name) => names.indexOf(name);

  return rows
    .map((row) => row.split(',').map(Number))
    .filter((cells) => cells[at(COLUMN.flags)] === ORDINARY_FRAME)
    .map((cells) => ({
      start: cells[at(COLUMN.start)] / NANOSECONDS_PER_MS,
      end: cells[at(COLUMN.end)] / NANOSECONDS_PER_MS,
    }));
}

/** Frames of `adb shell dumpsys gfxinfo <app> framestats`, in milliseconds, oldest first. */
export function readFrames(dump) {
  const blocks = dump.split(PROFILE_MARK).filter((part) => part.trim().startsWith(COLUMN.flags));
  const frames = new Map(blocks.flatMap(readBlock).map((frame) => [frame.start, frame]));

  return [...frames.values()].sort((a, b) => a.start - b.start);
}

export function percentile(values, share) {
  const sorted = [...values].sort((a, b) => a - b);

  return sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * share))] ?? 0;
}

export function median(values) {
  const sorted = [...values].sort((a, b) => a - b);
  const middle = sorted.length / 2;

  return (sorted[Math.ceil(middle) - 1] + sorted[Math.floor(middle)]) / 2;
}

/**
 * `perSecond` and `longestPause` tell whether the picture kept moving with the finger,
 * `slowFrame` how long nineteen of twenty frames took at most. A gesture that breaks
 * off draws good frames, only too few: `leastMs` is how long it should go on.
 */
export function summarize(frames, leastMs = 0) {
  if (frames.length < 2) {
    return { perSecond: 0, longestPause: Infinity, slowFrame: Infinity };
  }

  const pauses = frames.slice(1).map((frame, index) => frame.start - frames[index].start);
  const span = frames[frames.length - 1].start - frames[0].start;

  return {
    perSecond: (pauses.length / Math.max(span, leastMs)) * MS_PER_SECOND,
    longestPause: Math.max(...pauses),
    slowFrame: percentile(
      frames.map(({ start, end }) => end - start),
      0.95,
    ),
  };
}

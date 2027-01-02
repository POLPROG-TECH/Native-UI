import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { missedBudgets } from '../motion/budget.mjs';
import { median, readFrames, summarize } from '../motion/frames.mjs';

const MS = 1_000_000;
const HEADER = 'Flags,FrameTimelineVsyncId,IntendedVsync,Vsync,FrameCompleted,';

function dumpOf(frames) {
  const rows = frames.map(({ flags = 0, start, end }) => `${flags},1,${start * MS},0,${end * MS},`);

  return `Stats\n---PROFILEDATA---\n${[HEADER, ...rows].join('\n')}\n---PROFILEDATA---\n`;
}

describe('GIVEN the frame statistics of Android', () => {
  describe('WHEN they are read', () => {
    it('THEN ordinary frames come back once, in order and in milliseconds', () => {
      const frames = [
        { start: 32, end: 40 },
        { start: 16, end: 20 },
        { flags: 1, start: 48, end: 400 },
      ];

      assert.deepEqual(readFrames(dumpOf(frames) + dumpOf(frames)), [
        { start: 16, end: 20 },
        { start: 32, end: 40 },
      ]);
    });
  });
});

describe('GIVEN frames with one long gap', () => {
  describe('WHEN they are summed up', () => {
    it('THEN the gap is the longest pause and lowers the rate', () => {
      const starts = [0, 20, 40, 140];
      const summary = summarize(starts.map((start) => ({ start, end: start + 5 })));

      assert.equal(summary.longestPause, 100);
      assert.equal(Math.round(summary.perSecond), 21);
      assert.equal(summary.slowFrame, 5);
    });
  });
});

describe('GIVEN the results of several rounds', () => {
  describe('WHEN their middle is asked for', () => {
    it('THEN an even number of rounds gives the mean of the two middle ones', () => {
      assert.equal(median([60, 30]), 45);
      assert.equal(median([60, 30, 50]), 50);
    });
  });
});

describe('GIVEN a gesture that breaks off', () => {
  describe('WHEN its few good frames are summed up', () => {
    it('THEN the missing ones lower the rate', () => {
      const frames = [0, 20, 40, 60, 80, 100].map((start) => ({ start, end: start + 5 }));

      assert.equal(summarize(frames).perSecond, 50);
      assert.equal(summarize(frames, 1000).perSecond, 5);
    });
  });
});

describe('GIVEN nothing moved', () => {
  describe('WHEN the frames are summed up', () => {
    it('THEN no budget can be met', () => {
      const summary = summarize([]);

      assert.equal(summary.perSecond, 0);
      assert.equal(summary.longestPause, Infinity);
    });
  });
});

describe('GIVEN a budget for one engine', () => {
  const budget = {
    engine: 'fast',
    minPerSecond: 50,
    maxPauseMs: 40,
  };
  const row = (over) => ({
    scene: 'sheet',
    engine: 'fast',
    javaScript: 'busy',
    perSecond: 60,
    longestPause: 17,
    ...over,
  });

  describe('WHEN every scene stays inside', () => {
    it('THEN nothing is reported, also for the other engine', () => {
      const rows = [row(), row({ engine: 'slow', perSecond: 9 })];

      assert.deepEqual(missedBudgets(rows, budget), []);
    });
  });

  describe('WHEN no scene was measured with that engine', () => {
    it('THEN the check does not pass in silence', () => {
      const [missing] = missedBudgets([row({ engine: 'slow' })], budget);

      assert.match(missing, /No scene was measured with the engine "fast"/);
    });
  });

  describe('WHEN a scene is too slow and stops', () => {
    it('THEN both are reported', () => {
      const [rate, stop] = missedBudgets([row({ perSecond: 12, longestPause: 90 })], budget);

      assert.match(rate, /sheet with busy JavaScript: 12 frames/);
      assert.match(stop, /stood still for 90 ms/);
    });
  });
});

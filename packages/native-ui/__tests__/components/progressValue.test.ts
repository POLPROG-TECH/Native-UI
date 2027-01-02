import { clampProgress, progressPercent } from '../../src/components/progressBar/progressValue';

describe('clampProgress', () => {
  describe('GIVEN values outside the 0..1 range', () => {
    describe('WHEN they are clamped', () => {
      it('THEN they are pinned to the nearest bound', () => {
        expect([clampProgress(-0.5), clampProgress(0.4), clampProgress(2)]).toEqual([0, 0.4, 1]);
      });
    });
  });
});

describe('clampProgress without a known total', () => {
  describe('GIVEN 0 finished of 0 items', () => {
    describe('WHEN the fraction is clamped', () => {
      it('THEN it counts as no progress', () => {
        expect(clampProgress(0 / 0)).toBe(0);
      });
    });
  });
});

describe('progressPercent', () => {
  describe('GIVEN a fractional progress', () => {
    describe('WHEN it is converted', () => {
      it('THEN a rounded whole percentage is returned', () => {
        expect(progressPercent(0.426)).toBe(43);
      });
    });
  });
});

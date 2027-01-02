import {
  SLIDER_DIRECTION,
  fractionOf,
  nudgeValue,
  readableValue,
  sliderAccessibilityValue,
  snapToStep,
  valueAtFraction,
  type SliderRange,
} from '../../src/components/slider/sliderMath';

const PERCENT: SliderRange = { min: 0, max: 100, step: 5 };
const UNIT: SliderRange = { min: 0, max: 1, step: 0 };
const TENTHS: SliderRange = { min: 0, max: 1, step: 0.1 };
const CONTINUOUS_STEP_RATIO = 0.1;

describe('sliderMath', () => {
  describe('GIVEN a range with a step of 5', () => {
    describe('WHEN a value between two steps is snapped', () => {
      it('THEN it lands on the nearest step', () => {
        expect(snapToStep(42, PERCENT)).toBe(40);
        expect(snapToStep(43, PERCENT)).toBe(45);
      });
    });

    describe('WHEN a value outside the range is snapped', () => {
      it('THEN it is clamped to the nearest bound', () => {
        expect(snapToStep(-20, PERCENT)).toBe(0);
        expect(snapToStep(140, PERCENT)).toBe(100);
      });
    });

    describe('WHEN the value is nudged up at the maximum', () => {
      it('THEN it stays at the maximum', () => {
        expect(
          nudgeValue(SLIDER_DIRECTION.up, {
            value: 100,
            range: PERCENT,
            continuousStepRatio: CONTINUOUS_STEP_RATIO,
          }),
        ).toBe(100);
      });
    });

    describe('WHEN the value is nudged down', () => {
      it('THEN it moves by one step', () => {
        expect(
          nudgeValue(SLIDER_DIRECTION.down, {
            value: 50,
            range: PERCENT,
            continuousStepRatio: CONTINUOUS_STEP_RATIO,
          }),
        ).toBe(45);
      });
    });
  });

  describe('GIVEN a decimal step', () => {
    describe('WHEN values are snapped', () => {
      it('THEN the result carries no floating point noise', () => {
        expect(snapToStep(0.30000000000000004, TENTHS)).toBe(0.3);
        expect(valueAtFraction(0.7, TENTHS)).toBe(0.7);
      });
    });
  });

  describe('GIVEN a continuous range', () => {
    describe('WHEN a value is snapped', () => {
      it('THEN it is only clamped', () => {
        expect(snapToStep(0.4321, UNIT)).toBe(0.4321);
      });
    });

    describe('WHEN the value is nudged up', () => {
      it('THEN it moves by the configured share of the range', () => {
        expect(
          nudgeValue(SLIDER_DIRECTION.up, {
            value: 0.5,
            range: UNIT,
            continuousStepRatio: CONTINUOUS_STEP_RATIO,
          }),
        ).toBeCloseTo(0.6);
      });
    });

    describe('WHEN the accessibility value is built', () => {
      it('THEN only the text is sent, because Android reads the numbers as integers', () => {
        const value = sliderAccessibilityValue(0.5, UNIT, (v) => `${v * 100}%`);

        expect(value).toEqual({ text: '50%' });
      });
    });
  });

  describe('GIVEN a whole-number range', () => {
    describe('WHEN the accessibility value is built', () => {
      it('THEN min, max and now are sent with the text', () => {
        const value = sliderAccessibilityValue(40, PERCENT, String);

        expect(value).toEqual({ min: 0, max: 100, now: 40, text: '40' });
      });
    });

    describe('WHEN a position is converted to a fraction and back', () => {
      it('THEN the value round-trips', () => {
        expect(fractionOf(25, PERCENT)).toBe(0.25);
        expect(valueAtFraction(0.25, PERCENT)).toBe(25);
      });
    });
  });

  describe('GIVEN an empty range', () => {
    describe('WHEN the fraction is computed', () => {
      it('THEN it is 0 instead of a division by zero', () => {
        expect(fractionOf(5, { min: 5, max: 5, step: 0 })).toBe(0);
      });
    });
  });

  describe('GIVEN a minimum with more decimals than the step', () => {
    describe('WHEN values are snapped', () => {
      it('THEN every step keeps the offset of the minimum', () => {
        const range: SliderRange = { min: 0.5, max: 4.5, step: 1 };

        expect(snapToStep(0.5, range)).toBe(0.5);
        expect(snapToStep(1.4, range)).toBe(1.5);
        expect(snapToStep(4.5, range)).toBe(4.5);
      });
    });
  });

  describe('GIVEN a step small enough to print in exponent notation', () => {
    describe('WHEN a value is snapped', () => {
      it('THEN it is not rounded to zero', () => {
        expect(snapToStep(0.0000003, { min: 0, max: 0.000001, step: 0.0000001 })).toBe(0.0000003);
      });
    });
  });

  describe('GIVEN negative bounds', () => {
    describe('WHEN values are snapped', () => {
      it('THEN steps count from the minimum', () => {
        const range: SliderRange = { min: -10, max: -1, step: 3 };

        expect(snapToStep(-6, range)).toBe(-7);
        expect(snapToStep(-1, range)).toBe(-1);
      });
    });
  });

  describe('GIVEN a value that a finger left between two numbers', () => {
    describe('WHEN it is written for a reader', () => {
      it.each([
        { value: 18.574637, range: { min: 0, max: 100, step: 0 }, text: '19' },
        { value: 0.4267, range: { min: 0, max: 1, step: 0 }, text: '0.43' },
        { value: 2.4567, range: { min: 0, max: 10, step: 0 }, text: '2.5' },
        { value: 0.125, range: { min: 0, max: 1, step: 0.125 }, text: '0.125' },
        { value: 3, range: { min: 3, max: 3, step: 0 }, text: '3' },
      ])('THEN $value in $range reads $text', ({ value, range, text }) => {
        expect(readableValue(value, range)).toBe(text);
      });
    });
  });
});

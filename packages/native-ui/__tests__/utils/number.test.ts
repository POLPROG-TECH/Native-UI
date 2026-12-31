import { parseDecimalInput, type ParseDecimalOptions } from '../../src/utils/number';

describe('parseDecimalInput', () => {
  describe('GIVEN a number as people type it', () => {
    describe('WHEN it is parsed', () => {
      it.each([
        { notation: 'a decimal dot', input: '12.50', value: 12.5 },
        { notation: 'a decimal comma, as on European keyboards,', input: '12,50', value: 12.5 },
        { notation: 'a whole number', input: '100', value: 100 },
        { notation: 'a minus sign', input: '-3,5', value: -3.5 },
      ])('THEN $notation is understood ($input)', ({ input, value }) => {
        expect(parseDecimalInput(input)).toBe(value);
      });
    });
  });

  describe('GIVEN empty and non-numeric input', () => {
    describe('WHEN the results are checked', () => {
      it('THEN NaN is returned so callers can validate', () => {
        const fromEmpty = parseDecimalInput('');
        const fromText = parseDecimalInput('abc');

        expect(Number.isNaN(fromEmpty)).toBe(true);
        expect(Number.isNaN(fromText)).toBe(true);
      });
    });
  });
});

describe('parseDecimalInput grouping', () => {
  describe('GIVEN a pasted amount with thousands grouping', () => {
    describe('WHEN it is parsed without locale information', () => {
      it.each([
        ['1 234,56', 1234.56],
        ['1 234,56', 1234.56],
        ['1 234,56', 1234.56],
        ['1.234,56', 1234.56],
        ['1,234.56', 1234.56],
        ['1,234,567', 1234567],
        ['1.234.567', 1234567],
        ["1'234.50", 1234.5],
        ['  -1 234,5  ', -1234.5],
      ])('THEN the grouping is ignored and the full value is kept (%p, %p)', (input, expected) => {
        const result = parseDecimalInput(input);

        expect(result).toBe(expected);
      });
    });
  });

  describe('GIVEN input with non-numeric characters after the digits', () => {
    describe('WHEN it is parsed', () => {
      it('THEN NaN is returned so the caller can flag the field', () => {
        const result = parseDecimalInput('12abc');

        expect(Number.isNaN(result)).toBe(true);
      });
    });
  });

  describe('GIVEN "1,234" which is a decimal in pl-PL but grouping in en-US', () => {
    describe("WHEN it is parsed with each locale's decimal separator", () => {
      it('THEN the explicit separator wins over the heuristic', () => {
        const inferred = parseDecimalInput('1,234');
        const enUS = parseDecimalInput('1,234', { decimalSeparator: '.' });
        const plPL = parseDecimalInput('1.234', { decimalSeparator: ',' });

        expect(inferred).toBe(1.234);
        expect(enUS).toBe(1234);
        expect(plPL).toBe(1234);
      });
    });
  });

  describe('GIVEN two decimal commas in a pl-PL input', () => {
    describe('WHEN it is parsed with the comma as decimal separator', () => {
      it('THEN the malformed value is rejected', () => {
        const result = parseDecimalInput('1,2,3', { decimalSeparator: ',' });

        expect(Number.isNaN(result)).toBe(true);
      });
    });
  });

  describe('GIVEN text that JavaScript reads as a number and people do not', () => {
    describe.each(['0x10', '1e5', '0b11', 'Infinity', '-Infinity', '-', '.'])(
      'WHEN %s is parsed',
      (input) => {
        it('THEN it is rejected', () => {
          expect(parseDecimalInput(input)).toBeNaN();
        });
      },
    );
  });

  describe('GIVEN the separator of a device whose language uses neither a dot nor a comma', () => {
    const arabic: ParseDecimalOptions = {};
    Reflect.set(arabic, 'decimalSeparator', '٫');

    describe.each([
      ['12٫5', 12.5],
      ['1,234', 1234],
      ['1,234.56', 1234.56],
    ])('WHEN %s is parsed', (input, expected) => {
      it('THEN the comma groups thousands', () => {
        expect(parseDecimalInput(input, arabic)).toBe(expected);
      });
    });
  });

  describe('GIVEN a number that is still being typed', () => {
    describe.each([
      ['12.', 12],
      ['.5', 0.5],
      ['+3', 3],
      ['-0,25', -0.25],
    ])('WHEN %s is parsed', (input, expected) => {
      it('THEN the value so far is returned', () => {
        expect(parseDecimalInput(input)).toBe(expected);
      });
    });
  });
});

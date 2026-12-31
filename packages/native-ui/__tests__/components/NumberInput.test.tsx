import { fireEvent, screen } from '@testing-library/react';
import { useState } from 'react';
import {
  INVALID_NUMBER,
  NumberInput,
  type NumberInputProps,
  type NumberInputValue,
} from '../../src/components/NumberInput';
import { renderWithTheme } from '../test-utils';

interface HarnessProps extends Partial<NumberInputProps> {
  initial?: NumberInputValue;
  onReport?: (value: NumberInputValue) => void;
}

function Harness({ initial = null, onReport, ...props }: HarnessProps) {
  const [value, setValue] = useState<NumberInputValue>(initial);

  const handleChange = (next: NumberInputValue) => {
    setValue(next);
    onReport?.(next);
  };

  return (
    <>
      <NumberInput
        label="Amount"
        locale="pl-PL"
        minFractionDigits={2}
        maxFractionDigits={2}
        testID="amount"
        {...props}
        value={value}
        onChange={handleChange}
      />
      <button onClick={() => setValue(null)}>Reset</button>
      <button onClick={() => setValue('1000')}>Load</button>
    </>
  );
}

function field() {
  return screen.getByTestId('amount');
}

function type(text: string) {
  fireEvent.focus(field());
  fireEvent.change(field(), { target: { value: text } });
}

describe('NumberInput', () => {
  describe('GIVEN a Polish amount', () => {
    describe('WHEN "12345,5" is typed and the field is left', () => {
      it('THEN the text waits for the blur to be formatted and the value is exact', () => {
        const onReport = jest.fn();

        renderWithTheme(<Harness onReport={onReport} />);
        type('12345,5');

        expect(field()).toHaveValue('12345,5');

        fireEvent.blur(field());

        expect(field()).toHaveValue('12\u00a0345,50');
        expect(onReport.mock.calls).toEqual([['12345.5']]);
      });
    });

    describe('WHEN it is focused and left several times', () => {
      it('THEN nothing changes and nothing is reported', () => {
        const onReport = jest.fn();

        renderWithTheme(<Harness initial="12345.5" onReport={onReport} />);
        [1, 2, 3].forEach(() => {
          fireEvent.focus(field());

          expect(field()).toHaveValue('12345,50');

          fireEvent.blur(field());
        });

        expect(field()).toHaveValue('12\u00a0345,50');
        expect(onReport).not.toHaveBeenCalled();
      });
    });
  });

  describe('GIVEN text that is not finished', () => {
    describe.each([
      ['a sign', '-', INVALID_NUMBER],
      ['a trailing separator', '12,', '12'],
      ['a zero', '0', '0'],
    ])('WHEN %s is typed', (_name, text, value) => {
      it('THEN it stays as typed and no error shows yet', () => {
        const onReport = jest.fn();

        renderWithTheme(<Harness onReport={onReport} />);
        type(text);

        expect(field()).toHaveValue(text);
        expect(onReport).toHaveBeenLastCalledWith(value);
        expect(screen.queryByRole('alert')).not.toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a valid number', () => {
    describe('WHEN a letter is added', () => {
      it('THEN the number is withdrawn, the text stays, and the message shows after leaving', () => {
        const onReport = jest.fn();

        renderWithTheme(<Harness onReport={onReport} />);
        type('12');
        type('12x');
        fireEvent.blur(field());

        expect(onReport.mock.calls).toEqual([['12'], [INVALID_NUMBER]]);
        expect(field()).toHaveValue('12x');
        expect(screen.getByRole('alert')).toHaveTextContent('Enter a number');
      });
    });

    describe('WHEN it is erased', () => {
      it('THEN the value is empty, not zero', () => {
        const onReport = jest.fn();

        renderWithTheme(<Harness initial="12" onReport={onReport} />);
        type('');

        expect(onReport).toHaveBeenLastCalledWith(null);
      });
    });
  });

  describe('GIVEN invalid text in the field', () => {
    describe('WHEN the app resets the value', () => {
      it('THEN the text goes away too', () => {
        renderWithTheme(<Harness />);
        type('12x');
        fireEvent.click(screen.getByText('Reset'));

        expect(field()).toHaveValue('');
      });
    });
  });

  describe('GIVEN limits', () => {
    describe.each([
      ['below the minimum', '-1', 'Enter 0,00 or more'],
      ['above the maximum', '10001', 'Enter 10\u00a0000,00 or less'],
      ['too precise', '1,005', 'Decimal places allowed: 2'],
    ])('WHEN a number is %s', (_name, text, message) => {
      it('THEN it is reported as invalid and never rounded or clamped', () => {
        const onReport = jest.fn();

        renderWithTheme(<Harness min="0" max="10000" onReport={onReport} />);
        type(text);
        fireEvent.blur(field());

        expect(onReport).toHaveBeenLastCalledWith(INVALID_NUMBER);
        expect(field()).toHaveValue(text);
        expect(field()).toHaveAccessibleName(`Amount, ${message}`);
      });
    });
  });

  describe('GIVEN a field for whole numbers', () => {
    describe('WHEN a fraction is typed', () => {
      it('THEN the message asks for a whole number', () => {
        renderWithTheme(<Harness minFractionDigits={0} maxFractionDigits={0} />);
        type('1,5');
        fireEvent.blur(field());

        expect(screen.getByRole('alert')).toHaveTextContent('Enter a whole number');
      });
    });
  });

  describe('GIVEN an error from the app', () => {
    describe('WHEN the text is also not a number', () => {
      it('THEN the more precise message wins, even before the field is left', () => {
        renderWithTheme(<Harness error="Required" />);

        expect(screen.getByRole('alert')).toHaveTextContent('Required');

        type('x');

        expect(screen.getByRole('alert')).toHaveTextContent('Enter a number');
      });
    });
  });

  describe('GIVEN a value that comes from outside', () => {
    describe('WHEN it changes', () => {
      it('THEN the text follows', () => {
        renderWithTheme(<Harness initial="5" />);
        fireEvent.click(screen.getByText('Load'));

        expect(field()).toHaveValue('1000,00');
      });
    });
  });

  describe('GIVEN the locale of the app', () => {
    describe('WHEN the field has none of its own', () => {
      it('THEN numbers follow the app', () => {
        renderWithTheme(<Harness initial="1234.5" locale={undefined} />, {
          config: { colorMode: 'light', locale: 'de-DE' },
        });

        expect(field()).toHaveValue('1.234,50');
      });
    });
  });
});

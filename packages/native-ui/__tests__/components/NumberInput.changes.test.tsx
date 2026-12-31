import { fireEvent, screen } from '@testing-library/react';
import { useState } from 'react';
import {
  INVALID_NUMBER,
  NumberInput,
  type NumberInputProps,
  type NumberInputValue,
} from '../../src/components/NumberInput';
import { withDev } from '../shared/withDev';
import { renderWithTheme } from '../test-utils';

type Settings = Partial<Pick<NumberInputProps, 'min' | 'max' | 'maxFractionDigits' | 'locale'>>;

interface HarnessProps {
  initial: NumberInputValue;
  first: Settings;
  next: Settings;
  onReport: (value: NumberInputValue) => void;
}

function Harness({ initial, first, next, onReport }: HarnessProps) {
  const [value, setValue] = useState(initial);
  const [settings, setSettings] = useState(first);

  const handleChange = (changed: NumberInputValue) => {
    setValue(changed);
    onReport(changed);
  };

  return (
    <>
      <NumberInput
        label="Amount"
        locale="en-US"
        testID="amount"
        {...settings}
        value={value}
        onChange={handleChange}
      />
      <button onClick={() => setSettings(next)}>Change</button>
    </>
  );
}

function field() {
  return screen.getByTestId('amount');
}

function type(text: string) {
  fireEvent.focus(field());
  fireEvent.change(field(), { target: { value: text } });
  fireEvent.blur(field());
}

function renderField(props: Omit<HarnessProps, 'onReport'>) {
  const onReport = jest.fn();

  renderWithTheme(<Harness {...props} onReport={onReport} />);

  return onReport;
}

describe('NumberInput when its settings change', () => {
  describe('GIVEN a number above the limit', () => {
    describe('WHEN the limit is raised', () => {
      it('THEN the error goes away and the number is reported without typing it again', () => {
        const onReport = renderField({
          initial: null,
          first: { max: '100' },
          next: { max: '1000' },
        });

        type('500');

        expect(onReport).toHaveBeenLastCalledWith(INVALID_NUMBER);

        fireEvent.click(screen.getByText('Change'));

        expect(screen.queryByRole('alert')).not.toBeInTheDocument();
        expect(onReport.mock.calls).toEqual([[INVALID_NUMBER], ['500']]);
      });
    });
  });

  describe('GIVEN an accepted number', () => {
    describe('WHEN the limit falls below it', () => {
      it('THEN the error shows and the number is withdrawn', () => {
        const onReport = renderField({
          initial: null,
          first: { max: '1000' },
          next: { max: '50' },
        });

        type('600');
        fireEvent.click(screen.getByText('Change'));

        expect(screen.getByRole('alert')).toHaveTextContent('Enter 50 or less');
        expect(field()).toHaveValue('600');
        expect(onReport.mock.calls).toEqual([['600'], [INVALID_NUMBER]]);
      });
    });

    describe('WHEN the locale changes', () => {
      it('THEN the same number is written the new way and nothing is reported', () => {
        const onReport = renderField({
          initial: '1234',
          first: { locale: 'en-US' },
          next: { locale: 'de-DE' },
        });

        fireEvent.click(screen.getByText('Change'));

        expect(field()).toHaveValue('1.234');
        expect(onReport).not.toHaveBeenCalled();
      });
    });
  });

  describe('GIVEN text that is not a number', () => {
    describe('WHEN the locale changes', () => {
      it('THEN the text stays, with its error', () => {
        const onReport = renderField({
          initial: null,
          first: { locale: 'en-US' },
          next: { locale: 'de-DE' },
        });

        type('12x');
        fireEvent.click(screen.getByText('Change'));

        expect(field()).toHaveValue('12x');
        expect(screen.getByRole('alert')).toBeInTheDocument();
        expect(onReport.mock.calls).toEqual([[INVALID_NUMBER]]);
      });
    });
  });
});

describe('NumberInput with input that is not exact', () => {
  describe('GIVEN an empty string as the value and as a limit', () => {
    describe('WHEN the field is drawn', () => {
      it('THEN it is an empty field without that limit', () => {
        const onReport = renderField({ initial: '', first: { min: '', max: '' }, next: {} });

        expect(field()).toHaveValue('');

        type('-5');

        expect(onReport).toHaveBeenLastCalledWith('-5');
      });
    });
  });

  describe('GIVEN a value that is not an exact decimal', () => {
    describe('WHEN the field is drawn', () => {
      it.each(['1,5', '1e21'])('THEN "%s" is shown as it is and the developer is told', (value) => {
        const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});

        withDev(() => {
          renderField({ initial: value, first: {}, next: {} });
        });

        expect(field()).toHaveValue(value);
        expect(warn).toHaveBeenCalledWith(expect.stringContaining(`"${value}"`));
        warn.mockRestore();
      });
    });
  });

  describe('GIVEN a locale with an underscore', () => {
    describe('WHEN the field is drawn', () => {
      it('THEN the screen stays up, with English numbers', () => {
        renderField({ initial: '1234', first: { locale: 'pl_PL' }, next: {} });

        expect(field()).toHaveValue('1,234');
      });
    });
  });
});

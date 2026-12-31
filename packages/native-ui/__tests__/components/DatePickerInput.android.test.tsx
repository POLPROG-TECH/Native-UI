import React from 'react';
import { Platform } from 'react-native';
import { screen, fireEvent } from '@testing-library/react';
import { DatePickerInput } from '../../src/components/DatePickerInput';
import {
  cancelNativePicker,
  MockDateTimePicker,
  pickInNativePicker,
} from '../shared/dateTimePickerMock';
import { renderWithTheme } from '../test-utils';

jest.mock(
  '@react-native-community/datetimepicker',
  () => ({
    __esModule: true,
    default: jest.requireActual('../shared/dateTimePickerMock').MockDateTimePicker,
  }),
  { virtual: true },
);

const REFRESH = 'Refresh';
const CLOSE = 'Close';

function RefreshingForm({ onChange }: { onChange: (date: string, renders: number) => void }) {
  const [renders, setRenders] = React.useState(0);

  return (
    <>
      <button onClick={() => setRenders(renders + 1)}>{REFRESH}</button>
      <DatePickerInput label="Date" value="" onChange={(date) => onChange(date, renders)} />
    </>
  );
}

function ControlledForm() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <>
      <button onClick={() => setIsOpen(false)}>{CLOSE}</button>
      <DatePickerInput
        label="Date"
        value=""
        onChange={() => {}}
        mode="datetime"
        isOpen={isOpen}
        onOpen={() => setIsOpen(true)}
      />
    </>
  );
}

function openDialog(): void {
  fireEvent.click(screen.getByRole('button', { name: 'Date' }));
}

describe('DatePickerInput on Android', () => {
  beforeEach(() => {
    MockDateTimePicker.mockClear();
    jest.replaceProperty(Platform, 'OS', 'android');
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('GIVEN a date field with a value', () => {
    describe('WHEN it is rendered', () => {
      it('THEN it is a button and no dialog is open', () => {
        renderWithTheme(<DatePickerInput label="Date" value="2025-01-15" onChange={() => {}} />);

        expect(screen.getByRole('button', { name: 'Date' })).toBeInTheDocument();
        expect(screen.queryByTestId('native-picker')).not.toBeInTheDocument();
      });
    });

    describe('WHEN a day is picked in the dialog', () => {
      it('THEN the field reports the day and closes the dialog', () => {
        const onChange = jest.fn();
        const onClose = jest.fn();
        renderWithTheme(
          <DatePickerInput label="Date" value="2025-01-15" onChange={onChange} onClose={onClose} />,
        );

        openDialog();
        pickInNativePicker();

        expect(onChange).toHaveBeenCalledTimes(1);
        expect(onChange).toHaveBeenCalledWith('2025-06-15');
        expect(onClose).toHaveBeenCalledTimes(1);
        expect(screen.queryByTestId('native-picker')).not.toBeInTheDocument();
      });
    });

    describe('WHEN the dialog is cancelled', () => {
      it('THEN it closes and the value stays', () => {
        const onChange = jest.fn();
        const onClose = jest.fn();
        renderWithTheme(
          <DatePickerInput label="Date" value="2025-01-15" onChange={onChange} onClose={onClose} />,
        );

        openDialog();
        cancelNativePicker();

        expect(onChange).not.toHaveBeenCalled();
        expect(onClose).toHaveBeenCalledTimes(1);
        expect(screen.queryByTestId('native-picker')).not.toBeInTheDocument();
      });
    });

    describe('WHEN its dialog is open', () => {
      it('THEN the picker does not get the listener it warns about', () => {
        renderWithTheme(<DatePickerInput label="Date" value="2025-01-15" onChange={() => {}} />);

        openDialog();

        expect(MockDateTimePicker.mock.lastCall?.[0]).not.toHaveProperty('onChange');
      });
    });
  });

  describe('GIVEN an open dialog in a form that keeps re-rendering', () => {
    describe('WHEN the form renders again before the user confirms', () => {
      it('THEN the dialog gets the same value and listeners, so it keeps the half-made choice', () => {
        const onChange = jest.fn();
        renderWithTheme(<RefreshingForm onChange={onChange} />);
        openDialog();
        const before = MockDateTimePicker.mock.lastCall?.[0];

        fireEvent.click(screen.getByText(REFRESH));
        const after = MockDateTimePicker.mock.lastCall?.[0];

        expect(after?.value).toBe(before?.value);
        expect(after?.onValueChange).toBe(before?.onValueChange);
        expect(after?.onDismiss).toBe(before?.onDismiss);

        pickInNativePicker();

        expect(onChange).toHaveBeenCalledTimes(1);
        expect(onChange).toHaveBeenCalledWith('2025-06-15', 1);
      });
    });
  });

  describe('GIVEN a form that closed the time dialog on its own', () => {
    describe('WHEN the user opens the field again', () => {
      it('THEN it starts with the day', () => {
        renderWithTheme(<ControlledForm />);
        openDialog();
        pickInNativePicker();
        fireEvent.click(screen.getByText(CLOSE));

        openDialog();

        expect(screen.getByTestId('native-picker')).toHaveAttribute('data-mode', 'date');
      });
    });
  });

  describe('GIVEN a date and time field', () => {
    describe('WHEN a day is picked', () => {
      it('THEN the time dialog follows and nothing is reported yet', () => {
        const onChange = jest.fn();
        renderWithTheme(
          <DatePickerInput
            label="Date"
            value="2025-01-01T09:00"
            onChange={onChange}
            mode="datetime"
          />,
        );

        openDialog();
        expect(screen.getByTestId('native-picker')).toHaveAttribute('data-mode', 'date');
        pickInNativePicker();

        expect(screen.getByTestId('native-picker')).toHaveAttribute('data-mode', 'time');
        expect(onChange).not.toHaveBeenCalled();
      });
    });

    describe('WHEN a day and a time are picked', () => {
      it('THEN the value joins the day of the first dialog with the time of the second', () => {
        const onChange = jest.fn();
        renderWithTheme(
          <DatePickerInput
            label="Date"
            value="2025-01-01T09:00"
            onChange={onChange}
            mode="datetime"
          />,
        );

        openDialog();
        pickInNativePicker();
        pickInNativePicker();

        expect(onChange).toHaveBeenCalledTimes(1);
        expect(onChange).toHaveBeenCalledWith('2025-06-15T16:45');
        expect(screen.queryByTestId('native-picker')).not.toBeInTheDocument();
      });
    });

    describe('WHEN a day is picked and the time dialog is cancelled', () => {
      it('THEN the value stays, and the next opening starts with the day again', () => {
        const onChange = jest.fn();
        renderWithTheme(
          <DatePickerInput
            label="Date"
            value="2025-01-01T09:00"
            onChange={onChange}
            mode="datetime"
          />,
        );

        openDialog();
        pickInNativePicker();
        cancelNativePicker();

        expect(onChange).not.toHaveBeenCalled();
        expect(screen.queryByTestId('native-picker')).not.toBeInTheDocument();

        openDialog();

        expect(screen.getByTestId('native-picker')).toHaveAttribute('data-mode', 'date');
      });
    });
  });
});

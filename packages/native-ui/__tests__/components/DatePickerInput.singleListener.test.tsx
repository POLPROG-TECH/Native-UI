import { Platform } from 'react-native';
import { screen, fireEvent } from '@testing-library/react';
import { DatePickerInput } from '../../src/components/DatePickerInput';
import {
  cancelNativePicker,
  pickInNativePicker,
  SingleListenerPicker,
} from '../shared/dateTimePickerMock';
import { renderWithTheme } from '../test-utils';

jest.mock(
  '@react-native-community/datetimepicker',
  () => ({
    __esModule: true,
    default: jest.requireActual('../shared/dateTimePickerMock').SingleListenerPicker,
  }),
  { virtual: true },
);

jest.mock('@react-native-community/datetimepicker/package.json', () => ({ version: '9.0.0' }), {
  virtual: true,
});

const PLATFORMS = ['android', 'ios'] as const;

describe('DatePickerInput with version 9.0 of the native picker', () => {
  beforeEach(() => {
    SingleListenerPicker.mockClear();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe.each(PLATFORMS)('GIVEN an empty field on %s', (os) => {
    beforeEach(() => {
      jest.replaceProperty(Platform, 'OS', os);
    });

    describe('WHEN a day is picked', () => {
      it('THEN the field reports it and closes the picker', () => {
        const onChange = jest.fn();
        renderWithTheme(<DatePickerInput label="Date" value="" onChange={onChange} />);

        fireEvent.click(screen.getByRole('button', { name: 'Date' }));
        pickInNativePicker();

        expect(onChange).toHaveBeenCalledTimes(1);
        expect(onChange).toHaveBeenCalledWith('2025-06-15');
        expect(screen.queryByTestId('native-picker')).not.toBeInTheDocument();
      });
    });

    describe('WHEN the picker is closed without a choice', () => {
      it('THEN the value stays', () => {
        const onChange = jest.fn();
        renderWithTheme(<DatePickerInput label="Date" value="" onChange={onChange} />);

        fireEvent.click(screen.getByRole('button', { name: 'Date' }));
        cancelNativePicker();

        expect(onChange).not.toHaveBeenCalled();
        expect(screen.queryByTestId('native-picker')).not.toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a field with a value on iOS, where the picker stays in the field', () => {
    describe('WHEN it is closed without a choice', () => {
      it('THEN no change is reported', () => {
        const onChange = jest.fn();
        renderWithTheme(<DatePickerInput label="Date" value="2025-01-15" onChange={onChange} />);

        cancelNativePicker();

        expect(onChange).not.toHaveBeenCalled();
      });
    });
  });
});

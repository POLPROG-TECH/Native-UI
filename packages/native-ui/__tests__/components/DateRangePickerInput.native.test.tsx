import { Platform } from 'react-native';
import { screen, fireEvent } from '@testing-library/react';
import { DateRangePickerInput } from '../../src/components/DateRangePickerInput';
import { MockDateTimePicker, pickInNativePicker } from '../shared/dateTimePickerMock';
import { renderWithTheme } from '../test-utils';

jest.mock(
  '@react-native-community/datetimepicker',
  () => ({
    __esModule: true,
    default: jest.requireActual('../shared/dateTimePickerMock').MockDateTimePicker,
  }),
  { virtual: true },
);

const JUNE = 5;
const STAY = { start: '2025-06-01', end: '2025-06-20' };

function openDialog(name: string) {
  fireEvent.click(screen.getByRole('button', { name }));

  return MockDateTimePicker.mock.lastCall?.[0];
}

describe('DateRangePickerInput with the native picker', () => {
  beforeEach(() => {
    MockDateTimePicker.mockClear();
    jest.replaceProperty(Platform, 'OS', 'android');
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('GIVEN a range with both dates', () => {
    describe('WHEN another start is picked', () => {
      it('THEN the new range keeps its end', () => {
        const onChange = jest.fn();
        renderWithTheme(<DateRangePickerInput value={STAY} onChange={onChange} />);

        openDialog('Start');
        pickInNativePicker();

        expect(onChange).toHaveBeenCalledTimes(1);
        expect(onChange).toHaveBeenCalledWith({ start: '2025-06-15', end: STAY.end });
      });
    });

    describe('WHEN another end is picked', () => {
      it('THEN the new range keeps its start', () => {
        const onChange = jest.fn();
        renderWithTheme(<DateRangePickerInput value={STAY} onChange={onChange} />);

        openDialog('End');
        pickInNativePicker();

        expect(onChange).toHaveBeenCalledTimes(1);
        expect(onChange).toHaveBeenCalledWith({ start: STAY.start, end: '2025-06-15' });
      });
    });

    describe('WHEN the dialogs are opened', () => {
      it('THEN each date is the limit of the other one', () => {
        renderWithTheme(<DateRangePickerInput value={STAY} onChange={() => {}} />);

        expect(openDialog('Start')?.maximumDate).toEqual(new Date(2025, JUNE, 20));
        expect(openDialog('End')?.minimumDate).toEqual(new Date(2025, JUNE, 1));
      });
    });
  });
});

import { useState } from 'react';
import {
  DateRangePickerInput,
  type DateRangePickerInputProps,
  type DateRangeValue,
} from '@polprog/native-ui';

const BOOKING: DateRangeValue = { start: '2024-06-01', end: '2024-06-14' };

export function DateRangePickerInputPlayground({
  value: initialValue = BOOKING,
  onChange,
  ...props
}: Partial<DateRangePickerInputProps>) {
  const [value, setValue] = useState(initialValue);

  const handleChange = (next: DateRangeValue) => {
    setValue(next);
    onChange?.(next);
  };

  return (
    <DateRangePickerInput
      label="Booking period"
      startLabel="Start"
      endLabel="End"
      startPlaceholder="Check-in"
      endPlaceholder="Check-out"
      {...props}
      value={value}
      onChange={handleChange}
    />
  );
}

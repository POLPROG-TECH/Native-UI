import { useState } from 'react';
import { DatePickerInput, type DatePickerInputProps } from '@polprog/native-ui';

export function DatePickerInputPlayground({
  value: initialValue = '',
  onChange,
  ...props
}: Partial<DatePickerInputProps>) {
  const [value, setValue] = useState(initialValue);

  const handleChange = (next: string) => {
    setValue(next);
    onChange?.(next);
  };

  return (
    <DatePickerInput
      label="Date of Birth"
      placeholder="Select a date"
      mode="date"
      {...props}
      value={value}
      onChange={handleChange}
    />
  );
}

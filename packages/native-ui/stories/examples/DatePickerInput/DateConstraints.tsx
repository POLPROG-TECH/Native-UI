import { useState } from 'react';
import { DatePickerInput, Text, VStack } from '@polprog/native-ui';

export function DatePickerInputDateConstraints() {
  const [bookingDate, setBookingDate] = useState('2024-06-15');

  return (
    <VStack gap="md" style={{ maxWidth: 360 }}>
      <DatePickerInput
        label="Booking Date"
        value={bookingDate}
        minimumDate={new Date(2024, 0, 1)}
        maximumDate={new Date(2024, 11, 31)}
        onChange={setBookingDate}
      />
      <Text variant="caption" color="textTertiary">
        Constrained to year 2024 (Jan 1 - Dec 31)
      </Text>
    </VStack>
  );
}

import { useState } from 'react';
import { DateRangePickerInput, Text, VStack } from '@polprog/native-ui';

export function DateRangePickerInputEmptyWithPlaceholders() {
  const [rentalPeriod, setRentalPeriod] = useState({ start: '', end: '' });

  return (
    <VStack gap="md" style={{ maxWidth: 480 }}>
      <DateRangePickerInput
        label="Rental period"
        value={rentalPeriod}
        onChange={setRentalPeriod}
        startPlaceholder="Pick-up date"
        endPlaceholder="Drop-off date"
      />
      <Text variant="caption" color="textTertiary">
        Placeholders are shown when values are empty
      </Text>
    </VStack>
  );
}

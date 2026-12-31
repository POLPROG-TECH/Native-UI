import { useState } from 'react';
import { DateRangePickerInput, VStack } from '@polprog/native-ui';

export function DateRangePickerInputCustomLabels() {
  const [travelDates, setTravelDates] = useState({ start: '2024-07-10', end: '2024-07-24' });

  return (
    <VStack gap="md" style={{ maxWidth: 480 }}>
      <DateRangePickerInput
        label="Travel dates"
        value={travelDates}
        onChange={setTravelDates}
        startLabel="Departure"
        endLabel="Return"
        startPlaceholder="Fly out"
        endPlaceholder="Fly back"
      />
    </VStack>
  );
}

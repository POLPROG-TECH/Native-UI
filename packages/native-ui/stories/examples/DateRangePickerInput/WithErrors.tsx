import { useState } from 'react';
import { DateRangePickerInput, VStack } from '@polprog/native-ui';

export function DateRangePickerInputWithErrors() {
  const [eventPeriod, setEventPeriod] = useState({ start: '', end: '' });

  return (
    <VStack gap="md" style={{ maxWidth: 480 }}>
      <DateRangePickerInput
        label="Event period"
        value={eventPeriod}
        onChange={setEventPeriod}
        startError={eventPeriod.start === '' ? 'Start date is required' : undefined}
        endError={eventPeriod.end === '' ? 'End date is required' : undefined}
        required
      />
    </VStack>
  );
}

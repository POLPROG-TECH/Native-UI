import { useState } from 'react';
import { DatePickerInput, VStack } from '@polprog/native-ui';

/** The time makes it midnight here. A date without a time is read as midnight in UTC. */
const isInFuture = (day: string) => new Date(`${day}T00:00`) > new Date();

export function DatePickerInputErrorState() {
  const [deadline, setDeadline] = useState('');
  const [startDate, setStartDate] = useState('2099-12-31');

  return (
    <VStack gap="md" style={{ maxWidth: 360 }}>
      <DatePickerInput
        label="Deadline"
        value={deadline}
        error={deadline === '' ? 'Please select a deadline' : undefined}
        required
        placeholder="Required"
        onChange={setDeadline}
      />
      <DatePickerInput
        label="Start Date"
        value={startDate}
        error={isInFuture(startDate) ? 'Date cannot be in the future' : undefined}
        onChange={setStartDate}
      />
    </VStack>
  );
}

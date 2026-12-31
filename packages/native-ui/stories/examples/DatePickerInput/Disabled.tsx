import { useState } from 'react';
import { DatePickerInput, Text, VStack } from '@polprog/native-ui';

export function DatePickerInputDisabled() {
  const [lockedDate, setLockedDate] = useState('2024-01-01');

  return (
    <VStack gap="md" style={{ maxWidth: 360 }}>
      <DatePickerInput label="Locked Date" value={lockedDate} disabled onChange={setLockedDate} />
      <Text variant="caption" color="textTertiary">
        Disabled pickers have reduced opacity and cannot be opened
      </Text>
    </VStack>
  );
}

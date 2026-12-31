import { useState } from 'react';
import { DateRangePickerInput, Text, VStack } from '@polprog/native-ui';

export function DateRangePickerInputDisabled() {
  const [lockedRange, setLockedRange] = useState({ start: '2024-01-01', end: '2024-12-31' });

  return (
    <VStack gap="md" style={{ maxWidth: 480 }}>
      <DateRangePickerInput
        label="Locked range"
        value={lockedRange}
        onChange={setLockedRange}
        disabled
      />
      <Text variant="caption" color="textTertiary">
        Disabled ranges have reduced opacity and cannot be edited
      </Text>
    </VStack>
  );
}

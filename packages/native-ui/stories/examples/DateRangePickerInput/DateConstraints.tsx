import { useState } from 'react';
import { DateRangePickerInput, Text, VStack } from '@polprog/native-ui';

export function DateRangePickerInputDateConstraints() {
  const [period, setPeriod] = useState({ start: '2024-04-15', end: '2024-05-30' });

  return (
    <VStack gap="md" style={{ maxWidth: 480 }}>
      <DateRangePickerInput
        label="Q2 2024 only"
        value={period}
        onChange={setPeriod}
        minimumDate={new Date(2024, 3, 1)}
        maximumDate={new Date(2024, 5, 30)}
      />
      <Text variant="caption" color="textTertiary">
        Constrained to Apr 1 - Jun 30, 2024
      </Text>
    </VStack>
  );
}

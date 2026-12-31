import { useState } from 'react';
import { DateRangePickerInput, Text, VStack, type DateRangeValue } from '@polprog/native-ui';

export function DateRangePickerInputClearable() {
  const [value, setValue] = useState<DateRangeValue>({
    start: '2024-06-01',
    end: '2024-06-14',
  });

  return (
    <VStack gap="md" style={{ maxWidth: 480 }}>
      <DateRangePickerInput
        label="Flexible dates"
        value={value}
        onChange={setValue}
        clearable
        startPlaceholder="From"
        endPlaceholder="To"
      />
      <Text variant="caption" color="textTertiary">
        Start: {value.start || '(empty)'} | End: {value.end || '(empty)'}
      </Text>
    </VStack>
  );
}

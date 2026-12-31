import { useState } from 'react';
import { DatePickerInput, Text, VStack } from '@polprog/native-ui';

export function DatePickerInputClearable() {
  const [value, setValue] = useState('2024-03-20');

  return (
    <VStack gap="md" style={{ maxWidth: 360 }}>
      <DatePickerInput
        label="Due Date"
        value={value}
        onChange={setValue}
        clearable
        onClear={() => setValue('')}
        placeholder="No date selected"
      />
      <Text variant="caption" color="textTertiary">
        Current value: {value || '(empty)'}
      </Text>
    </VStack>
  );
}

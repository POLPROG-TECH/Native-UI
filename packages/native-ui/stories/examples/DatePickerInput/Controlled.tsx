import { useState } from 'react';
import { DatePickerInput, Text, VStack } from '@polprog/native-ui';

export function DatePickerInputControlled() {
  const [value, setValue] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  return (
    <VStack gap="md" style={{ maxWidth: 360 }}>
      <DatePickerInput
        label="Controlled Picker"
        value={value}
        onChange={setValue}
        isOpen={isOpen}
        onOpen={() => setIsOpen(true)}
        onClose={() => setIsOpen(false)}
        clearable
        onClear={() => setValue('')}
        placeholder="Pick a date"
      />
      <Text variant="caption" color="textTertiary">
        isOpen: {String(isOpen)} | value: {value || '(none)'}
      </Text>
    </VStack>
  );
}

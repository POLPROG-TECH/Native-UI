import { useState } from 'react';
import { DatePickerInput, Text, VStack } from '@polprog/native-ui';

export function DatePickerInputPlaceholder() {
  const [appointment, setAppointment] = useState('');

  return (
    <VStack gap="md" style={{ maxWidth: 360 }}>
      <DatePickerInput
        label="Appointment"
        placeholder="Choose a date..."
        value={appointment}
        onChange={setAppointment}
      />
      <Text variant="caption" color="textTertiary">
        Placeholder is shown when value is empty
      </Text>
    </VStack>
  );
}

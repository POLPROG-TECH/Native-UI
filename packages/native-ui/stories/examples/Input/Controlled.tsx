import { useState } from 'react';
import { Input, Text, VStack } from '@polprog/native-ui';

const MIN_LENGTH = 3;

export function InputControlled() {
  const [value, setValue] = useState('');
  const isTooShort = value.length > 0 && value.length < MIN_LENGTH;

  return (
    <VStack gap="md" style={{ maxWidth: 360 }}>
      <Input
        label="Username"
        placeholder={`At least ${MIN_LENGTH} characters`}
        value={value}
        onChangeText={setValue}
        error={isTooShort ? `Must be at least ${MIN_LENGTH} characters` : undefined}
        required
      />
      <Text variant="caption" color="textTertiary">
        Characters: {value.length}
      </Text>
    </VStack>
  );
}

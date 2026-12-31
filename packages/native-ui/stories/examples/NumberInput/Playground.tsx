import { useState } from 'react';
import {
  INVALID_NUMBER,
  NumberInput,
  type NumberInputProps,
  type NumberInputValue,
  Text,
  VStack,
} from '@polprog/native-ui';

function describe(value: NumberInputValue): string {
  if (value === INVALID_NUMBER) {
    return 'not a number';
  }

  return value ?? 'empty';
}

export function NumberInputPlayground(props: Partial<NumberInputProps>) {
  const [amount, setAmount] = useState<NumberInputValue>('1234.5');

  return (
    <VStack gap="sm" style={{ maxWidth: 360 }}>
      <NumberInput
        label="Amount"
        hint="Between 0 and 100,000"
        min="0"
        max="100000"
        minFractionDigits={2}
        maxFractionDigits={2}
        {...props}
        value={amount}
        onChange={setAmount}
      />
      <Text variant="caption" color="textSecondary">
        Value: {describe(amount)}
      </Text>
    </VStack>
  );
}

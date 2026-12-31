import { useState } from 'react';
import { Input, VStack } from '@polprog/native-ui';

export function InputErrorState() {
  const [email, setEmail] = useState('not-an-email');
  const [amount, setAmount] = useState('');

  return (
    <VStack gap="md" style={{ maxWidth: 360 }}>
      <Input
        label="Email"
        value={email}
        error={email.includes('@') ? undefined : 'Please enter a valid email address'}
        onChangeText={setEmail}
      />
      <Input
        label="Amount"
        value={amount}
        error={amount === '' ? 'Amount is required' : undefined}
        required
        onChangeText={setAmount}
      />
    </VStack>
  );
}

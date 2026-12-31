import { useState } from 'react';
import { Input, VStack } from '@polprog/native-ui';

export function InputKeyboardTypes() {
  const [text, setText] = useState('');
  const [email, setEmail] = useState('');
  const [numeric, setNumeric] = useState('');
  const [decimal, setDecimal] = useState('');
  const [phone, setPhone] = useState('');

  return (
    <VStack gap="md" style={{ maxWidth: 360 }}>
      <Input
        label="Default"
        placeholder="Any text"
        keyboardType="default"
        value={text}
        onChangeText={setText}
      />
      <Input
        label="Email"
        placeholder="email@example.com"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />
      <Input
        label="Numeric"
        placeholder="12345"
        keyboardType="numeric"
        value={numeric}
        onChangeText={setNumeric}
      />
      <Input
        label="Decimal"
        placeholder="0.00"
        keyboardType="decimal-pad"
        value={decimal}
        onChangeText={setDecimal}
      />
      <Input
        label="Phone"
        placeholder="+48 123 456 789"
        keyboardType="phone-pad"
        value={phone}
        onChangeText={setPhone}
      />
    </VStack>
  );
}

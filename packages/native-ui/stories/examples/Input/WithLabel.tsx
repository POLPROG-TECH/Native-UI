import { useState } from 'react';
import { Input, VStack } from '@polprog/native-ui';

export function InputWithLabel() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <VStack gap="md" style={{ maxWidth: 360 }}>
      <Input label="Full Name" placeholder="John Doe" value={fullName} onChangeText={setFullName} />
      <Input
        label="Email"
        placeholder="john@example.com"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />
      <Input
        label="Password"
        placeholder="Enter password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />
    </VStack>
  );
}

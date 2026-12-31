import { useState } from 'react';
import { Box, Input, Text, VStack } from '@polprog/native-ui';

export function InputFormLayout() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');

  return (
    <Box p="lg" bg="surface" radius="lg" elevation="sm" style={{ maxWidth: 400 }}>
      <VStack gap="md">
        <Text variant="h2">Contact Information</Text>
        <Input
          label="First Name"
          placeholder="John"
          required
          value={firstName}
          onChangeText={setFirstName}
        />
        <Input
          label="Last Name"
          placeholder="Doe"
          required
          value={lastName}
          onChangeText={setLastName}
        />
        <Input
          label="Email"
          placeholder="john@example.com"
          keyboardType="email-address"
          required
          value={email}
          onChangeText={setEmail}
        />
        <Input
          label="Phone"
          placeholder="+48 123 456 789"
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
        />
        <Input
          label="Notes"
          placeholder="Optional notes..."
          value={notes}
          onChangeText={setNotes}
        />
      </VStack>
    </Box>
  );
}

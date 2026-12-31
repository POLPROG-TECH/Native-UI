import { useState } from 'react';
import { Button, Checkbox, Heading, Input, Text, VStack } from '@polprog/native-ui';

const MIN_PASSWORD_LENGTH = 8;

const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export function FormsWithValidation() {
  const [createdFor, setCreatedFor] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('invalid@');
  const [password, setPassword] = useState('');
  const [agreed, setAgreed] = useState(false);

  const canSubmit =
    agreed && fullName !== '' && isEmail(email) && password.length >= MIN_PASSWORD_LENGTH;

  return (
    <VStack gap="lg" style={{ maxWidth: 420 }}>
      <Heading level={2}>Create Account</Heading>
      <VStack gap="md">
        <Input
          label="Full Name"
          placeholder="John Doe"
          value={fullName}
          onChangeText={setFullName}
          required
        />
        <Input
          label="Email"
          placeholder="name@company.com"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          error={isEmail(email) ? undefined : 'Please enter a valid email address'}
          required
        />
        <Input
          label="Password"
          placeholder={`Minimum ${MIN_PASSWORD_LENGTH} characters`}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          required
          error={
            password.length > 0 && password.length < MIN_PASSWORD_LENGTH
              ? `Password must be at least ${MIN_PASSWORD_LENGTH} characters`
              : undefined
          }
        />
        <Checkbox label="I agree to the Terms of Service" checked={agreed} onChange={setAgreed} />
      </VStack>
      <Button title="Create Account" onPress={() => setCreatedFor(email)} disabled={!canSubmit} />
      {createdFor !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Account created for {createdFor}
        </Text>
      )}
    </VStack>
  );
}

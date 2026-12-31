import { useState } from 'react';
import { Button, Input, Text, VStack } from '@polprog/native-ui';
import { schemaValidator, textInputProps, useForm } from '@polprog/native-ui/forms';
import { z } from 'zod';

const schema = z
  .object({
    email: z.email('Enter an email address'),
    password: z.string().min(8, 'Use at least 8 characters'),
    repeated: z.string(),
  })
  .refine(({ password, repeated }) => password === repeated, {
    message: 'The passwords differ',
    path: ['repeated'],
  });

type Registration = z.infer<typeof schema>;

export function FormStateWithZod() {
  const [registered, setRegistered] = useState('');
  const form = useForm<Registration>({
    initialValues: { email: '', password: '', repeated: '' },
    validate: schemaValidator(schema),
    onSubmit: ({ email }) => setRegistered(email),
  });

  return (
    <VStack gap="sm" style={{ maxWidth: 360 }}>
      <Input
        label="Email"
        keyboardType="email-address"
        autoCapitalize="none"
        {...textInputProps(form.field('email'))}
      />
      <Input label="Password" secureTextEntry {...textInputProps(form.field('password'))} />
      <Input label="Repeat password" secureTextEntry {...textInputProps(form.field('repeated'))} />
      <Button title="Register" onPress={form.submit} />
      {registered !== '' && <Text color="textSecondary">Registered: {registered}</Text>}
    </VStack>
  );
}

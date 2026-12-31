import { useState } from 'react';
import { Button, Input, Select, Text, VStack } from '@polprog/native-ui';
import { fromController, textInputProps, valueProps } from '@polprog/native-ui/forms';
import { Controller, useForm } from 'react-hook-form';

interface Ticket {
  subject: string;
  priority: string;
}

const PRIORITIES = [
  { value: 'low', label: 'Low' },
  { value: 'high', label: 'High' },
];

export function FormStateWithReactHookForm() {
  const [sent, setSent] = useState('');
  const { control, handleSubmit } = useForm<Ticket>({
    defaultValues: { subject: '', priority: 'low' },
  });

  return (
    <VStack gap="sm" style={{ maxWidth: 360 }}>
      <Controller
        control={control}
        name="subject"
        rules={{ required: 'Enter a subject' }}
        render={(controller) => (
          <Input label="Subject" required {...textInputProps(fromController(controller))} />
        )}
      />
      <Controller
        control={control}
        name="priority"
        render={(controller) => (
          <Select
            label="Priority"
            options={PRIORITIES}
            {...valueProps(fromController(controller))}
          />
        )}
      />
      <Button title="Send" onPress={handleSubmit(({ subject }) => setSent(subject))} />
      {sent !== '' && <Text color="textSecondary">Sent: {sent}</Text>}
    </VStack>
  );
}

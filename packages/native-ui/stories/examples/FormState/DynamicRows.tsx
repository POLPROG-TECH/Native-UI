import { useRef, useState } from 'react';
import { Button, HStack, Input, Text, VStack } from '@polprog/native-ui';
import { textInputProps, useForm } from '@polprog/native-ui/forms';

/** Each guest has a stable id, so removing one never moves the errors of another. */
type Guests = Record<string, string>;

const FIRST_GUEST = 'guest-1';

function validate(guests: Guests) {
  const fieldErrors = Object.fromEntries(
    Object.entries(guests).map(([id, name]) => [id, name ? undefined : 'Enter a name']),
  );

  return { fieldErrors };
}

export function FormStateDynamicRows() {
  const [saved, setSaved] = useState<string[]>([]);
  const lastId = useRef(1);
  const form = useForm<Guests>({
    initialValues: { [FIRST_GUEST]: '' },
    validate,
    onSubmit: (guests) => setSaved(Object.values(guests)),
  });

  const addGuest = () => {
    lastId.current += 1;
    form.setValue(`guest-${lastId.current}`, '');
  };

  return (
    <VStack gap="sm" style={{ maxWidth: 420 }}>
      {Object.keys(form.values).map((id, index) => (
        <HStack key={id} gap="sm" style={{ alignItems: 'flex-end' }}>
          <Input
            label={`Guest ${index + 1}`}
            containerStyle={{ flex: 1 }}
            {...textInputProps(form.field(id))}
          />
          <Button
            title="Remove"
            variant="ghost"
            accessibilityLabel={`Remove guest ${index + 1}`}
            onPress={() => form.removeField(id)}
          />
        </HStack>
      ))}
      <Button title="Add guest" variant="secondary" onPress={addGuest} />
      <Button title="Save" onPress={form.submit} />
      {saved.length > 0 && <Text color="textSecondary">Saved: {saved.join(', ')}</Text>}
    </VStack>
  );
}

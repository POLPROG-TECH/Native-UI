import { useState } from 'react';
import { TextArea, VStack } from '@polprog/native-ui';

const MIN_LENGTH = 20;

export function TextAreaWithError() {
  const [description, setDescription] = useState('Too short');

  return (
    <VStack gap="md" style={{ maxWidth: 400 }}>
      <TextArea
        label="Description"
        value={description}
        error={
          description.length < MIN_LENGTH
            ? `Description must be at least ${MIN_LENGTH} characters`
            : undefined
        }
        required
        onChangeText={setDescription}
      />
    </VStack>
  );
}

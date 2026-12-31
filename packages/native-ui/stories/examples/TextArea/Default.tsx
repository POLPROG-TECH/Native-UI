import { useState } from 'react';
import { TextArea, VStack } from '@polprog/native-ui';

export function TextAreaDefault() {
  const [notes, setNotes] = useState('');

  return (
    <VStack gap="md" style={{ maxWidth: 400 }}>
      <TextArea
        label="Notes"
        placeholder="Add your notes here..."
        value={notes}
        onChangeText={setNotes}
      />
    </VStack>
  );
}

import { useState } from 'react';
import { Input, Text, VStack } from '@polprog/native-ui';

export function InputRequired() {
  const [projectName, setProjectName] = useState('');

  return (
    <VStack gap="md" style={{ maxWidth: 360 }}>
      <Input
        label="Project Name"
        placeholder="My Project"
        required
        value={projectName}
        onChangeText={setProjectName}
      />
      <Text variant="caption" color="textTertiary">
        Required fields show * next to the label
      </Text>
    </VStack>
  );
}

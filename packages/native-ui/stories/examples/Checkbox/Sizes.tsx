import { useState } from 'react';
import { Checkbox, VStack } from '@polprog/native-ui';

export function CheckboxSizes() {
  const [small, setSmall] = useState(true);
  const [medium, setMedium] = useState(true);

  return (
    <VStack gap="md">
      <Checkbox checked={small} onChange={setSmall} label="Small (sm)" size="sm" />
      <Checkbox checked={medium} onChange={setMedium} label="Medium (md)" size="md" />
    </VStack>
  );
}

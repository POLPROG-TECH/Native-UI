import { useState } from 'react';
import { Checkbox, HStack } from '@polprog/native-ui';

export function CheckboxWithoutLabel() {
  const [first, setFirst] = useState(false);
  const [second, setSecond] = useState(true);
  const [locked, setLocked] = useState(true);

  return (
    <HStack gap="lg">
      <Checkbox checked={first} onChange={setFirst} accessibilityLabel="Select first row" />
      <Checkbox checked={second} onChange={setSecond} accessibilityLabel="Select second row" />
      <Checkbox
        checked={locked}
        onChange={setLocked}
        accessibilityLabel="Select locked row"
        disabled
      />
    </HStack>
  );
}

import { useState } from 'react';
import { Checkbox, VStack } from '@polprog/native-ui';

export function CheckboxChecked() {
  const [unchecked, setUnchecked] = useState(false);
  const [checked, setChecked] = useState(true);

  return (
    <VStack gap="md">
      <Checkbox checked={unchecked} onChange={setUnchecked} label="Unchecked" />
      <Checkbox checked={checked} onChange={setChecked} label="Checked" />
    </VStack>
  );
}

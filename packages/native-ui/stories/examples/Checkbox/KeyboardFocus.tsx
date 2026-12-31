import { useState } from 'react';
import { Checkbox, VStack } from '@polprog/native-ui';

function Preference({ label }: { label: string }) {
  const [checked, setChecked] = useState(false);

  return <Checkbox checked={checked} onChange={setChecked} label={label} />;
}

export function CheckboxKeyboardFocus() {
  return (
    <VStack gap="md">
      <Preference label="Email notifications" />
      <Preference label="Push notifications" />
    </VStack>
  );
}

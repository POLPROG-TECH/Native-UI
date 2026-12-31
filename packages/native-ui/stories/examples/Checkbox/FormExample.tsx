import { useState } from 'react';
import { Card, Checkbox, Text, VStack } from '@polprog/native-ui';

function Preference({ label }: { label: string }) {
  const [checked, setChecked] = useState(false);

  return <Checkbox checked={checked} onChange={setChecked} label={label} />;
}

export function CheckboxFormExample() {
  return (
    <Card style={{ maxWidth: 360 }}>
      <VStack gap="sm">
        <Text variant="h3">Preferences</Text>
        <Preference label="Email notifications" />
        <Preference label="Push notifications" />
        <Preference label="Marketing emails" />
        <Preference label="Weekly digest" />
      </VStack>
    </Card>
  );
}

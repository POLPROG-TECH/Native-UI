import { useState } from 'react';
import { Switch, VStack } from '@polprog/native-ui';

function Preference({ label, subtitle }: { label: string; subtitle?: string }) {
  const [enabled, setEnabled] = useState(false);

  return <Switch value={enabled} onValueChange={setEnabled} label={label} subtitle={subtitle} />;
}

export function SwitchWithSubtitle() {
  return (
    <VStack gap="md" style={{ maxWidth: 360 }}>
      <Preference label="Push Notifications" subtitle="Receive alerts for new activity" />
      <Preference label="Auto-Save" subtitle="Automatically save drafts every 30 seconds" />
    </VStack>
  );
}

import { useState } from 'react';
import { Card, Switch, Text, VStack } from '@polprog/native-ui';

function Preference({ label, subtitle }: { label: string; subtitle?: string }) {
  const [enabled, setEnabled] = useState(false);

  return <Switch value={enabled} onValueChange={setEnabled} label={label} subtitle={subtitle} />;
}

export function SwitchSettingsPattern() {
  return (
    <Card style={{ maxWidth: 400 }}>
      <VStack gap="sm">
        <Text variant="h3">Notifications</Text>
        <Preference label="Push Notifications" subtitle="Alerts for important updates" />
        <Preference label="Email Notifications" subtitle="Weekly summary and reports" />
        <Preference label="Sound" subtitle="Play sound for notifications" />
        <Preference label="Vibration" />
      </VStack>
    </Card>
  );
}

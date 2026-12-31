import { useState } from 'react';
import { Box, ListSwitchItem, type ListSwitchItemProps } from '@polprog/native-ui';

function Preference(props: Omit<ListSwitchItemProps, 'value' | 'onValueChange'>) {
  const [enabled, setEnabled] = useState(false);

  return <ListSwitchItem {...props} value={enabled} onValueChange={setEnabled} />;
}

export function ListSwitchItemDefault() {
  return (
    <Box bg="surface" radius="lg" style={{ maxWidth: 400, overflow: 'hidden' }}>
      <Preference label="Push Notifications" />
      <Preference label="Sound Effects" />
      <Preference label="Haptic Feedback" />
      <Preference label="Auto-Sync" hideDivider />
    </Box>
  );
}

import { useState } from 'react';
import { Box, ListSwitchItem } from '@polprog/native-ui';

export function ListSwitchItemDisabled() {
  const [backup, setBackup] = useState(false);
  const [mobileData, setMobileData] = useState(false);

  return (
    <Box bg="surface" radius="lg" style={{ maxWidth: 400, overflow: 'hidden' }}>
      <ListSwitchItem label="Automatic backup" value={backup} onValueChange={setBackup} />
      <ListSwitchItem
        label="Use mobile data"
        subtitle={backup ? undefined : 'Turn on automatic backup first'}
        value={mobileData}
        onValueChange={setMobileData}
        disabled={!backup}
        hideDivider
      />
    </Box>
  );
}

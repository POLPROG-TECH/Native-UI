import { useState } from 'react';
import { ActionSheet, Button, Text, VStack } from '@polprog/native-ui';

export function ActionSheetPlayground() {
  const [open, setOpen] = useState(false);
  const [lastAction, setLastAction] = useState('none');

  return (
    <VStack gap="sm">
      <Button title="Invoice actions" onPress={() => setOpen(true)} />
      <Text variant="caption" color="textTertiary">
        Last action: {lastAction}
      </Text>
      <ActionSheet
        visible={open}
        onClose={() => setOpen(false)}
        title="Invoice 2026/11"
        actions={[
          { label: 'Share', onPress: () => setLastAction('share') },
          { label: 'Duplicate', onPress: () => setLastAction('duplicate') },
          { label: 'Archive', onPress: () => setLastAction('archive'), disabled: true },
          { label: 'Delete invoice', onPress: () => setLastAction('delete'), destructive: true },
        ]}
      />
    </VStack>
  );
}

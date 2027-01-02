import { useState } from 'react';
import { Card, HStack, Menu, Text, VStack } from '@polprog/native-ui';

export function MenuContextMenu() {
  const [lastAction, setLastAction] = useState('none');

  return (
    <VStack gap="sm" style={{ width: 320, maxWidth: '100%' }}>
      <Menu
        openOn="longPress"
        accessibilityLabel="Invoice 2026/11"
        trigger={(trigger) => (
          <Card onPress={() => setLastAction('open')} {...trigger}>
            <HStack gap="md" justify="space-between" align="center">
              <VStack gap="xs" style={{ flexShrink: 1 }}>
                <Text variant="label">Invoice 2026/11</Text>
                <Text variant="bodySmall" color="textSecondary">
                  Hold down for actions
                </Text>
              </VStack>
              <Text variant="mono">€ 1,240</Text>
            </HStack>
          </Card>
        )}
        items={[
          { id: 'open', label: 'Open', onPress: () => setLastAction('open') },
          { id: 'share', label: 'Share', onPress: () => setLastAction('share') },
          { id: 'copy', label: 'Duplicate', onPress: () => setLastAction('duplicate') },
          {
            id: 'danger',
            items: [
              {
                id: 'delete',
                label: 'Delete',
                tone: 'destructive',
                onPress: () => setLastAction('delete'),
              },
            ],
          },
        ]}
        testID="card-menu"
      />
      <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
        Last action: {lastAction}
      </Text>
    </VStack>
  );
}

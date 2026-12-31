import { useState } from 'react';
import { ActionTile, HStack, SystemIcon, Text, VStack } from '@polprog/native-ui';

export function ActionTileQuickActions() {
  const [lastAction, setLastAction] = useState('');

  return (
    <VStack gap="sm">
      <HStack gap="sm" style={{ width: 360, maxWidth: '100%' }}>
        <ActionTile
          icon={({ color, size }) => <SystemIcon name="plus" color={color} size={size} />}
          label="Add"
          tone="primary"
          onPress={() => setLastAction('Add')}
        />
        <ActionTile
          icon={({ color, size }) => <SystemIcon name="search" color={color} size={size} />}
          label="Search"
          tone="neutral"
          onPress={() => setLastAction('Search')}
        />
        <ActionTile
          icon={<Text variant="h3">◎</Text>}
          label="Budgets"
          tone="success"
          onPress={() => setLastAction('Budgets')}
        />
        <ActionTile
          icon={<Text variant="h3">◔</Text>}
          label="Analytics"
          tone="warning"
          onPress={() => setLastAction('Analytics')}
        />
      </HStack>
      {lastAction !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Pressed: {lastAction}
        </Text>
      )}
    </VStack>
  );
}

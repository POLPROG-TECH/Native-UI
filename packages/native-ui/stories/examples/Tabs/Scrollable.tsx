import { useState } from 'react';
import { Tabs, Text, VStack } from '@polprog/native-ui';

const ORDER_TABS = [
  { value: 'open', label: 'Open orders' },
  { value: 'done', label: 'Completed orders' },
  { value: 'archived', label: 'Archived orders' },
] as const;

type OrderTab = (typeof ORDER_TABS)[number]['value'];

export function TabsScrollable() {
  const [tab, setTab] = useState<OrderTab>('open');

  return (
    <VStack gap="md">
      <Tabs
        accessibilityLabel="Orders"
        value={tab}
        onChange={setTab}
        tabs={ORDER_TABS}
        scrollable
      />
      <Text variant="caption" color="textTertiary">
        Showing: {tab}
      </Text>
    </VStack>
  );
}

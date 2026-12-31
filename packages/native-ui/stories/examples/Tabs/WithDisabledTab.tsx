import { useState } from 'react';
import { Tabs, Text, VStack } from '@polprog/native-ui';

const ORDER_TABS = [
  { value: 'open', label: 'Open' },
  { value: 'done', label: 'Completed' },
  { value: 'archived', label: 'Archived', disabled: true },
] as const;

type OrderTab = (typeof ORDER_TABS)[number]['value'];

export function TabsWithDisabledTab() {
  const [tab, setTab] = useState<OrderTab>('open');

  return (
    <VStack gap="md">
      <Tabs accessibilityLabel="Orders" value={tab} onChange={setTab} tabs={ORDER_TABS} />
      <Text variant="caption" color="textTertiary">
        Showing: {tab}
      </Text>
    </VStack>
  );
}

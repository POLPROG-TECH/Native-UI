import { Accordion, Section, Tabs, Text, VStack } from '@polprog/native-ui';
import { useState } from 'react';

const ORDER_TABS = [
  { value: 'open', label: 'Open', testID: 'tab-open' },
  { value: 'done', label: 'Completed', testID: 'tab-done' },
  { value: 'archived', label: 'Archived', testID: 'tab-archived' },
] as const;

type OrderTab = (typeof ORDER_TABS)[number]['value'];

export function NavigationSection() {
  const [tab, setTab] = useState<OrderTab>('open');

  return (
    <Section title="Navigation">
      <VStack gap="md">
        <Tabs accessibilityLabel="Orders" tabs={ORDER_TABS} value={tab} onChange={setTab} />
        <Text testID="tab-status">Showing: {tab}</Text>
        <Accordion title="Shipping" subtitle="2 to 4 business days" testID="shipping">
          <Text color="textSecondary">Orders placed before noon ship the same day.</Text>
        </Accordion>
      </VStack>
    </Section>
  );
}

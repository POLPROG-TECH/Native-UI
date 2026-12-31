import { useState } from 'react';
import { Accordion, Text, VStack } from '@polprog/native-ui';

const TOPICS = [
  { id: 'shipping', title: 'Shipping', body: 'Orders placed before noon ship the same day.' },
  { id: 'returns', title: 'Returns', body: 'Send any item back within 30 days.' },
  { id: 'warranty', title: 'Warranty', body: 'Every product is covered for two years.' },
] as const;

type Topic = (typeof TOPICS)[number]['id'];

export function AccordionSingleOpen() {
  const [open, setOpen] = useState<Topic | null>('shipping');

  return (
    <VStack>
      {TOPICS.map((topic) => (
        <Accordion
          key={topic.id}
          title={topic.title}
          expanded={open === topic.id}
          onExpandedChange={(expanded) => setOpen(expanded ? topic.id : null)}
        >
          <Text color="textSecondary">{topic.body}</Text>
        </Accordion>
      ))}
    </VStack>
  );
}

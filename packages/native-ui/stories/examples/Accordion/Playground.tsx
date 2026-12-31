import { Accordion, Text, type AccordionProps } from '@polprog/native-ui';

const SHIPPING = 'Orders placed before noon ship the same day.';

export function AccordionPlayground(props: Partial<AccordionProps>) {
  return (
    <Accordion title="Shipping" subtitle="2 to 4 business days" {...props}>
      <Text color="textSecondary">{SHIPPING}</Text>
    </Accordion>
  );
}

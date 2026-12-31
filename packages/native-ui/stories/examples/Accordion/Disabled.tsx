import { Accordion, Text, type AccordionProps } from '@polprog/native-ui';

const SHIPPING = 'Orders placed before noon ship the same day.';

export function AccordionDisabled(props: Partial<AccordionProps>) {
  return (
    <Accordion title="Shipping" subtitle="2 to 4 business days" disabled {...props}>
      <Text color="textSecondary">{SHIPPING}</Text>
    </Accordion>
  );
}

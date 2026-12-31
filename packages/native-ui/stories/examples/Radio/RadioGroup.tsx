import { useState } from 'react';
import { Card, Radio, Text, VStack } from '@polprog/native-ui';

const PLANS = [
  { value: 'monthly', label: 'Monthly - €9.99/mo' },
  { value: 'yearly', label: 'Yearly - €99.99/yr (save 17%)' },
  { value: 'lifetime', label: 'Lifetime - €199.99' },
] as const;

type Plan = (typeof PLANS)[number]['value'];

export function RadioGroupExample() {
  const [plan, setPlan] = useState<Plan>('monthly');

  return (
    <Card style={{ maxWidth: 360 }}>
      <VStack gap="sm">
        <Text variant="h3">Billing Period</Text>
        {PLANS.map(({ value, label }) => (
          <Radio
            key={value}
            selected={plan === value}
            label={label}
            onPress={() => setPlan(value)}
          />
        ))}
      </VStack>
    </Card>
  );
}

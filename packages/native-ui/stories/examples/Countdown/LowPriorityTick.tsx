import { useState } from 'react';
import { Countdown, Text, VStack } from '@polprog/native-ui';

const TWO_DAYS_MS = 48 * 60 * 60 * 1000;

export function CountdownLowPriorityTick() {
  const [target] = useState(() => new Date(Date.now() + TWO_DAYS_MS));

  return (
    <VStack gap="sm">
      <Text variant="label" color="textSecondary">
        Re-renders every 30 s
      </Text>
      <Countdown to={target} format="hm" tickMs={30_000} variant="body" />
    </VStack>
  );
}

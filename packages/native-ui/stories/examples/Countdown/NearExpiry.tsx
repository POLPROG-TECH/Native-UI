import { useState } from 'react';
import { Countdown, Text, VStack } from '@polprog/native-ui';

const FIVE_SECONDS_MS = 5_000;

export function CountdownNearExpiry() {
  const [target] = useState(() => new Date(Date.now() + FIVE_SECONDS_MS));
  const [expired, setExpired] = useState(false);

  return (
    <VStack gap="md">
      <Countdown
        to={target}
        format="ms"
        expiredLabel="Time up!"
        variant="h3"
        color="error"
        onExpire={() => setExpired(true)}
      />
      <Text variant="caption" color="textTertiary" accessibilityLiveRegion="polite">
        {expired ? 'onExpire was called.' : 'onExpire runs when the time is up.'}
      </Text>
    </VStack>
  );
}

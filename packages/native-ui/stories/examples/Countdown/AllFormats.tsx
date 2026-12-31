import { useState } from 'react';
import { Box, Countdown, HStack, Text, VStack } from '@polprog/native-ui';

const SECOND_MS = 1000;
const MINUTE_MS = 60 * SECOND_MS;
const HOUR_MS = 60 * MINUTE_MS;
const TIME_LEFT_MS = 2 * HOUR_MS + 15 * MINUTE_MS + 4 * SECOND_MS;

export function CountdownAllFormats() {
  const [target] = useState(() => new Date(Date.now() + TIME_LEFT_MS));

  return (
    <VStack gap="md">
      {(['auto', 'hm', 'hms', 'ms'] as const).map((format) => (
        <HStack key={format} gap="md" align="center">
          <Box style={{ width: 70 }}>
            <Text variant="label" color="textSecondary">
              {format}
            </Text>
          </Box>
          <Countdown to={target} format={format} variant="body" color="textPrimary" />
        </HStack>
      ))}
    </VStack>
  );
}

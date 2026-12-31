import { useState } from 'react';
import { Button, HStack, Text, VStack } from '@polprog/native-ui';

export function ButtonStates() {
  const [lastAction, setLastAction] = useState('');

  return (
    <VStack gap="lg">
      <VStack gap="sm">
        <Text variant="label" color="textSecondary">
          Normal
        </Text>
        <Button title="Enabled Button" onPress={() => setLastAction('Enabled Button')} />
      </VStack>
      <VStack gap="sm">
        <Text variant="label" color="textSecondary">
          Disabled
        </Text>
        <HStack gap="sm" wrap>
          {(['primary', 'secondary', 'outline', 'ghost', 'danger'] as const).map((v) => (
            <Button key={v} title={v} variant={v} disabled onPress={() => setLastAction(v)} />
          ))}
        </HStack>
      </VStack>
      <VStack gap="sm">
        <Text variant="label" color="textSecondary">
          Loading
        </Text>
        <HStack gap="sm" wrap>
          {(['primary', 'secondary', 'outline', 'danger'] as const).map((v) => (
            <Button key={v} title={v} variant={v} loading onPress={() => setLastAction(v)} />
          ))}
        </HStack>
      </VStack>
      {lastAction !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Pressed: {lastAction}
        </Text>
      )}
    </VStack>
  );
}

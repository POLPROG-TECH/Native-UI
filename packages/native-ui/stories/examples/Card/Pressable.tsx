import { useState } from 'react';
import { Card, Heading, Text, VStack } from '@polprog/native-ui';

export function CardPressable() {
  const [lastAction, setLastAction] = useState('');

  return (
    <>
      <Card onPress={() => setLastAction('Pressable Card')} accessibilityHint="Opens details">
        <VStack gap="sm">
          <Heading level={2}>Pressable Card</Heading>
          <Text variant="body" color="textSecondary">
            Tap to see the scale animation and the action below.
          </Text>
        </VStack>
      </Card>
      {lastAction !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Pressed: {lastAction}
        </Text>
      )}
    </>
  );
}

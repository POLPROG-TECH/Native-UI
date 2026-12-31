import { useState } from 'react';
import { Button, Text, VStack } from '@polprog/native-ui';

export function ButtonWithGlow() {
  const [lastAction, setLastAction] = useState('');

  return (
    <VStack gap="lg" style={{ maxWidth: 360 }}>
      <VStack gap="sm">
        <Text variant="label" color="textSecondary">
          glow = true (variant-based)
        </Text>
        <Button title="Save Entry" glow onPress={() => setLastAction('Save Entry')} />
        <Button
          title="Delete Account"
          variant="danger"
          glow
          onPress={() => setLastAction('Delete Account')}
        />
      </VStack>
      <VStack gap="sm">
        <Text variant="label" color="textSecondary">
          glow = custom color
        </Text>
        <Button title="Promo Action" glow="#F59E0B" onPress={() => setLastAction('Promo Action')} />
        <Button
          title="Alt Accent"
          variant="outline"
          glow="#10B981"
          onPress={() => setLastAction('Alt Accent')}
        />
      </VStack>
      <VStack gap="sm">
        <Text variant="label" color="textSecondary">
          glow suppressed while disabled
        </Text>
        <Button
          title="Disabled + glow"
          glow
          disabled
          onPress={() => setLastAction('Disabled + glow')}
        />
      </VStack>
      {lastAction !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Pressed: {lastAction}
        </Text>
      )}
    </VStack>
  );
}

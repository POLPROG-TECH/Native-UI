import { useState } from 'react';
import { Button, Text, VStack } from '@polprog/native-ui';

export function ButtonFullWidth() {
  const [lastAction, setLastAction] = useState('');

  return (
    <VStack gap="md" style={{ maxWidth: 360 }}>
      <Button
        title="Full Width Primary"
        fullWidth
        onPress={() => setLastAction('Full Width Primary')}
      />
      <Button
        title="Full Width Outline"
        variant="outline"
        fullWidth
        onPress={() => setLastAction('Full Width Outline')}
      />
      <Button
        title="Full Width Danger"
        variant="danger"
        fullWidth
        onPress={() => setLastAction('Full Width Danger')}
      />
      {lastAction !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Pressed: {lastAction}
        </Text>
      )}
    </VStack>
  );
}

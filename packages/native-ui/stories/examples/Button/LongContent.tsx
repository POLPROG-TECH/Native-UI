import { useState } from 'react';
import { Button, Text, VStack } from '@polprog/native-ui';

export function ButtonLongContent() {
  const [lastAction, setLastAction] = useState('');

  return (
    <VStack gap="md" style={{ maxWidth: 280 }}>
      <Button title="Short" onPress={() => setLastAction('Short')} />
      <Button title="A bit longer label" onPress={() => setLastAction('A bit longer label')} />
      <Button
        title="This is an extremely long button label that should either wrap cleanly or truncate"
        onPress={() =>
          setLastAction(
            'This is an extremely long button label that should either wrap cleanly or truncate',
          )
        }
      />
      <Button
        title="Full width + long title avoids horizontal overflow"
        fullWidth
        onPress={() => setLastAction('Full width + long title avoids horizontal overflow')}
      />
      {lastAction !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Pressed: {lastAction}
        </Text>
      )}
    </VStack>
  );
}

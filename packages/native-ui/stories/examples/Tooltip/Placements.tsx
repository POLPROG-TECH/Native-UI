import { useState } from 'react';
import { Button, HStack, Text, Tooltip } from '@polprog/native-ui';

export function TooltipPlacements() {
  const [lastAction, setLastAction] = useState('');

  return (
    <>
      <HStack gap="3xl">
        <Tooltip content="Shown above" placement="top" visible>
          <Button title="Top" variant="secondary" onPress={() => setLastAction('Top')} />
        </Tooltip>
        <Tooltip content="Shown below" placement="bottom" visible>
          <Button title="Bottom" variant="secondary" onPress={() => setLastAction('Bottom')} />
        </Tooltip>
      </HStack>
      {lastAction !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Pressed: {lastAction}
        </Text>
      )}
    </>
  );
}

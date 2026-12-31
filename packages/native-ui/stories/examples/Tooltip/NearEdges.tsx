import { useState } from 'react';
import { Button, Text, Tooltip } from '@polprog/native-ui';

export function TooltipNearEdges() {
  const [lastAction, setLastAction] = useState('');

  return (
    <>
      <Tooltip content="Stays inside the window" placement="top" visible testID="corner-tip">
        <Button title="Corner" variant="secondary" onPress={() => setLastAction('Corner')} />
      </Tooltip>
      {lastAction !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Pressed: {lastAction}
        </Text>
      )}
    </>
  );
}

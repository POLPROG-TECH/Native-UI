import { useState } from 'react';
import { Button, Text, Tooltip, type TooltipProps } from '@polprog/native-ui';

export function TooltipDisabled(props: Partial<TooltipProps>) {
  const [lastAction, setLastAction] = useState('');

  return (
    <>
      <Tooltip content="Copies the invite link" placement="top" disabled {...props}>
        <Button
          title="No tooltip"
          variant="secondary"
          onPress={() => setLastAction('No tooltip')}
        />
      </Tooltip>
      {lastAction !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Pressed: {lastAction}
        </Text>
      )}
    </>
  );
}

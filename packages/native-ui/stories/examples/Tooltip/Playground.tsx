import { useState } from 'react';
import { Button, Text, Tooltip, type TooltipProps } from '@polprog/native-ui';

export function TooltipPlayground(props: Partial<TooltipProps>) {
  const [lastAction, setLastAction] = useState('');

  return (
    <>
      <Tooltip content="Copies the invite link" placement="top" {...props} testID="copy-tip">
        <Button title="Copy link" variant="secondary" onPress={() => setLastAction('Copy link')} />
      </Tooltip>
      {lastAction !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Pressed: {lastAction}
        </Text>
      )}
    </>
  );
}

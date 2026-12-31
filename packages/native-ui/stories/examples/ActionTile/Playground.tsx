import { useState } from 'react';
import { ActionTile, SystemIcon, Text, type ActionTileProps } from '@polprog/native-ui';

export function ActionTilePlayground({ onPress, ...props }: Partial<ActionTileProps>) {
  const [presses, setPresses] = useState(0);

  const handlePress = () => {
    setPresses((count) => count + 1);
    onPress?.();
  };

  return (
    <>
      <>
        <ActionTile
          icon={({ color, size }) => <SystemIcon name="plus" color={color} size={size} />}
          label="Add entry"
          tone="primary"
          {...props}
          onPress={handlePress}
        />
        {presses > 0 && (
          <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
            Entries added: {presses}
          </Text>
        )}
      </>
      {presses > 0 && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Presses: {presses}
        </Text>
      )}
    </>
  );
}

import { useState } from 'react';
import { ListItem, Text, type ListItemProps } from '@polprog/native-ui';

export function ListItemPlayground({ onPress, ...props }: Partial<ListItemProps>) {
  const [presses, setPresses] = useState(0);

  const handlePress = () => {
    setPresses((count) => count + 1);
    onPress?.();
  };

  return (
    <>
      <ListItem
        title="Settings Item"
        subtitle="Description text"
        {...props}
        onPress={handlePress}
      />
      {presses > 0 && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Presses: {presses}
        </Text>
      )}
    </>
  );
}

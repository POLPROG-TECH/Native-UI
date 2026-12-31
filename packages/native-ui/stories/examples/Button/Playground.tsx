import { useState } from 'react';
import { Button, Text, type ButtonProps } from '@polprog/native-ui';

export function ButtonPlayground({ onPress, ...props }: Partial<ButtonProps>) {
  const [presses, setPresses] = useState(0);

  const handlePress = () => {
    setPresses((count) => count + 1);
    onPress?.();
  };

  return (
    <>
      <Button title="Click Me" variant="primary" size="md" {...props} onPress={handlePress} />
      {presses > 0 && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Presses: {presses}
        </Text>
      )}
    </>
  );
}

import { useState } from 'react';
import { SettingsRow, Text, type SettingsRowProps } from '@polprog/native-ui';

export function SettingsRowPlayground({ onPress, ...props }: Partial<SettingsRowProps>) {
  const [presses, setPresses] = useState(0);

  const handlePress = () => {
    setPresses((count) => count + 1);
    onPress?.();
  };

  return (
    <>
      <SettingsRow label="General" icon="⚙️" {...props} onPress={handlePress} />
      {presses > 0 && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Presses: {presses}
        </Text>
      )}
    </>
  );
}

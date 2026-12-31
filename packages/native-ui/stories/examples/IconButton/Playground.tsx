import { useState } from 'react';
import { Text as RNText } from 'react-native';
import { IconButton, Text, type IconButtonProps } from '@polprog/native-ui';

const EmojiIcon = ({ children }: { children: string }) => (
  <RNText style={{ fontSize: 20 }}>{children}</RNText>
);

export function IconButtonPlayground({ onPress, ...props }: Partial<IconButtonProps>) {
  const [presses, setPresses] = useState(0);

  const handlePress = () => {
    setPresses((count) => count + 1);
    onPress?.();
  };

  return (
    <>
      <IconButton
        icon={<EmojiIcon>⚙️</EmojiIcon>}
        accessibilityLabel="Settings"
        variant="default"
        size="md"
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

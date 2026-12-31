import { useState } from 'react';
import { Text as RNText } from 'react-native';
import { HStack, IconButton, Text } from '@polprog/native-ui';

const EmojiIcon = ({ children }: { children: string }) => (
  <RNText style={{ fontSize: 20 }}>{children}</RNText>
);

export function IconButtonDisabledState() {
  const [lastAction, setLastAction] = useState('');

  return (
    <>
      <HStack gap="lg">
        {(['default', 'primary', 'ghost', 'danger'] as const).map((variant) => (
          <IconButton
            key={variant}
            icon={<EmojiIcon>🔒</EmojiIcon>}
            variant={variant}
            disabled
            accessibilityLabel="Locked"
            onPress={() => setLastAction('Locked')}
          />
        ))}
      </HStack>
      {lastAction !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Pressed: {lastAction}
        </Text>
      )}
    </>
  );
}

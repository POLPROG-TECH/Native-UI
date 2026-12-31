import { useState } from 'react';
import { Text as RNText } from 'react-native';
import { HStack, IconButton, Text, VStack } from '@polprog/native-ui';

const EmojiIcon = ({ children }: { children: string }) => (
  <RNText style={{ fontSize: 20 }}>{children}</RNText>
);

export function IconButtonAllSizes() {
  const [lastAction, setLastAction] = useState('');

  return (
    <>
      <HStack gap="lg" align="center">
        {(['sm', 'md', 'lg'] as const).map((size) => (
          <VStack key={size} gap="xs" align="center">
            <IconButton
              icon={<EmojiIcon>🔔</EmojiIcon>}
              size={size}
              accessibilityLabel={`Notifications ${size}`}
              onPress={() => setLastAction(`Notifications ${size}`)}
            />
            <Text variant="caption" color="textTertiary">
              {size}
            </Text>
          </VStack>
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

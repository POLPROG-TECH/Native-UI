import { useState } from 'react';
import { Text as RNText } from 'react-native';
import { HStack, IconButton, Text, VStack } from '@polprog/native-ui';

const EmojiIcon = ({ children }: { children: string }) => (
  <RNText style={{ fontSize: 20 }}>{children}</RNText>
);

export function IconButtonAllVariants() {
  const [lastAction, setLastAction] = useState('');

  return (
    <>
      <HStack gap="lg">
        {(['default', 'primary', 'ghost', 'danger'] as const).map((variant) => (
          <VStack key={variant} gap="xs" align="center">
            <IconButton
              icon={<EmojiIcon>⚙️</EmojiIcon>}
              variant={variant}
              accessibilityLabel={variant}
              onPress={() => setLastAction(variant)}
            />
            <Text variant="caption" color="textTertiary">
              {variant}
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

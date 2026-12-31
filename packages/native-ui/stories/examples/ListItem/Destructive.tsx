import { useState } from 'react';
import { Text as RNText } from 'react-native';
import { Box, ListItem, Text, useTheme } from '@polprog/native-ui';

const EmojiIcon = ({ children, bg }: { children: string; bg?: string }) => {
  const theme = useTheme();

  return (
    <RNText
      style={{
        fontSize: 20,
        width: 36,
        height: 36,
        lineHeight: 36,
        textAlign: 'center',
        backgroundColor: bg ?? theme.colors.surfaceSecondary,
        borderRadius: 10,
        overflow: 'hidden',
      }}
    >
      {children}
    </RNText>
  );
};

const DestructiveEmojiIcon = ({ children }: { children: string }) => {
  const theme = useTheme();

  return <EmojiIcon bg={`${theme.colors.error}22`}>{children}</EmojiIcon>;
};

export function ListItemDestructive() {
  const [lastAction, setLastAction] = useState('');

  return (
    <Box bg="surface" radius="lg" style={{ maxWidth: 400, overflow: 'hidden' }}>
      <ListItem title="Sign Out" destructive onPress={() => setLastAction('Sign Out')} />
      <ListItem
        title="Delete Account"
        icon={<DestructiveEmojiIcon>🗑️</DestructiveEmojiIcon>}
        destructive
        onPress={() => setLastAction('Delete Account')}
        hideDivider
      />
      {lastAction !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Pressed: {lastAction}
        </Text>
      )}
    </Box>
  );
}

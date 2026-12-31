import { useState } from 'react';
import { Text as RNText } from 'react-native';
import { Box, ListItem, Text, useTheme } from '@polprog/native-ui';

const EmojiIcon = ({ children }: { children: string }) => {
  const theme = useTheme();

  return (
    <RNText
      style={{
        fontSize: 20,
        width: 36,
        height: 36,
        lineHeight: 36,
        textAlign: 'center',
        backgroundColor: theme.colors.surfaceSecondary,
        borderRadius: 10,
        overflow: 'hidden',
      }}
    >
      {children}
    </RNText>
  );
};

export function ListItemNavigationRows() {
  const [lastAction, setLastAction] = useState('');

  return (
    <Box bg="surface" radius="lg" style={{ maxWidth: 400, overflow: 'hidden' }}>
      <ListItem
        title="Profile"
        icon={<EmojiIcon>👤</EmojiIcon>}
        onPress={() => setLastAction('Profile')}
      />
      <ListItem
        title="Notifications"
        icon={<EmojiIcon>🔔</EmojiIcon>}
        onPress={() => setLastAction('Notifications')}
      />
      <ListItem
        title="Appearance"
        icon={<EmojiIcon>🎨</EmojiIcon>}
        onPress={() => setLastAction('Appearance')}
      />
      <ListItem
        title="Privacy"
        icon={<EmojiIcon>🔒</EmojiIcon>}
        onPress={() => setLastAction('Privacy')}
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

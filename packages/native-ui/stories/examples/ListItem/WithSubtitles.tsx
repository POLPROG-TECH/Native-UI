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

export function ListItemWithSubtitles() {
  const [lastAction, setLastAction] = useState('');

  return (
    <Box bg="surface" radius="lg" style={{ maxWidth: 400, overflow: 'hidden' }}>
      <ListItem
        title="John Doe"
        subtitle="john@example.com"
        icon={<EmojiIcon>👤</EmojiIcon>}
        onPress={() => setLastAction('John Doe')}
      />
      <ListItem
        title="Backup"
        subtitle="Last backup: 2 hours ago"
        icon={<EmojiIcon>☁️</EmojiIcon>}
        onPress={() => setLastAction('Backup')}
      />
      <ListItem
        title="Storage"
        subtitle="2.3 GB of 5 GB used"
        icon={<EmojiIcon>💾</EmojiIcon>}
        value="46%"
        onPress={() => setLastAction('Storage')}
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

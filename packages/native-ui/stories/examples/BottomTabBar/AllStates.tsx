import { useState, type ReactNode } from 'react';
import { View } from 'react-native';
import { BottomTabBar, Box, Text, VStack, type BottomTabBarItem } from '@polprog/native-ui';

const EmojiIcon = (glyph: string) =>
  function Icon({ color, size }: { color: string; size: number }) {
    return (
      <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontSize: size - 2, color }}>{glyph}</Text>
      </View>
    );
  };

const HOME_TABS: BottomTabBarItem[] = [
  { key: 'home', label: 'Home', icon: EmojiIcon('🏠') },
  { key: 'stats', label: 'Stats', icon: EmojiIcon('📊') },
  { key: 'challenges', label: 'Challenges', icon: EmojiIcon('🏆') },
  { key: 'settings', label: 'Settings', icon: EmojiIcon('⚙️') },
];

const BADGED_TABS: BottomTabBarItem[] = [
  { key: 'home', label: 'Home', icon: EmojiIcon('🏠') },
  { key: 'inbox', label: 'Inbox', icon: EmojiIcon('✉️'), badge: 3 },
  { key: 'notifications', label: 'Alerts', icon: EmojiIcon('🔔'), badge: '99+' },
  { key: 'profile', label: 'Profile', icon: EmojiIcon('👤') },
];

function Frame({ children }: { children: ReactNode }) {
  return (
    <Box
      bg="background"
      style={{ width: 390, maxWidth: '100%', height: 120, justifyContent: 'flex-end' }}
    >
      {children}
    </Box>
  );
}

export function BottomTabBarAllStates() {
  const [plainTab, setPlainTab] = useState('home');
  const [badgedTab, setBadgedTab] = useState('inbox');
  const [interactiveTab, setInteractiveTab] = useState('home');

  return (
    <VStack gap="lg">
      <VStack gap="sm">
        <Text variant="label" color="textSecondary">
          Default - 4 tabs, active = Home
        </Text>
        <Frame>
          <BottomTabBar items={HOME_TABS} activeKey={plainTab} onSelect={setPlainTab} />
        </Frame>
      </VStack>
      <VStack gap="sm">
        <Text variant="label" color="textSecondary">
          With badges
        </Text>
        <Frame>
          <BottomTabBar items={BADGED_TABS} activeKey={badgedTab} onSelect={setBadgedTab} />
        </Frame>
      </VStack>
      <VStack gap="sm">
        <Text variant="label" color="textSecondary">
          Interactive (click to switch)
        </Text>
        <Frame>
          <BottomTabBar items={HOME_TABS} activeKey={interactiveTab} onSelect={setInteractiveTab} />
        </Frame>
      </VStack>
    </VStack>
  );
}

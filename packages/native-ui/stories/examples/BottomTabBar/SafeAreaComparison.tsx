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

export function BottomTabBarSafeAreaComparison() {
  const [activeKey, setActiveKey] = useState('home');

  return (
    <VStack gap="lg">
      {[
        { label: 'iPhone 15 Pro (home indicator)', inset: 34 },
        { label: 'Pixel 8 (gesture nav)', inset: 24 },
        { label: 'Android 3-button nav', inset: 0 },
      ].map(({ label, inset }) => (
        <VStack key={label} gap="sm">
          <Text variant="label" color="textSecondary">
            {label} - safeBottomInset = {inset}
          </Text>
          <Frame>
            <BottomTabBar
              items={HOME_TABS}
              activeKey={activeKey}
              safeBottomInset={inset}
              onSelect={setActiveKey}
            />
          </Frame>
        </VStack>
      ))}
    </VStack>
  );
}

import { useState, type ReactNode } from 'react';
import { View } from 'react-native';
import {
  BottomTabBar,
  Box,
  Text,
  type BottomTabBarItem,
  type BottomTabBarProps,
} from '@polprog/native-ui';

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

export function BottomTabBarPlayground({
  activeKey: initialKey = 'home',
  onSelect,
  ...props
}: Partial<BottomTabBarProps>) {
  const [activeKey, setActiveKey] = useState(initialKey);

  const handleSelect = (key: string) => {
    setActiveKey(key);
    onSelect?.(key);
  };

  return (
    <Frame>
      <BottomTabBar
        items={HOME_TABS}
        safeBottomInset={24}
        {...props}
        activeKey={activeKey}
        onSelect={handleSelect}
      />
    </Frame>
  );
}

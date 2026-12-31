import { useState, type ReactNode } from 'react';
import {
  BottomTabBar,
  Box,
  SystemIcon,
  type BottomTabBarItem,
  type SystemIconName,
} from '@polprog/native-ui';

const GlyphIcon = (name: SystemIconName): BottomTabBarItem['icon'] =>
  function Icon({ color, size }) {
    return <SystemIcon name={name} color={color} size={size} />;
  };

const GLYPH_TABS: BottomTabBarItem[] = [
  { key: 'search', label: 'Search', icon: GlyphIcon('search') },
  { key: 'create', label: 'Create', icon: GlyphIcon('plus') },
  { key: 'alerts', label: 'Alerts', icon: GlyphIcon('alert'), badge: 2 },
  { key: 'more', label: 'More', icon: GlyphIcon('more') },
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

export function BottomTabBarKeyboardFocus() {
  const [activeKey, setActiveKey] = useState('search');

  return (
    <Frame>
      <BottomTabBar items={GLYPH_TABS} activeKey={activeKey} onSelect={setActiveKey} />
    </Frame>
  );
}

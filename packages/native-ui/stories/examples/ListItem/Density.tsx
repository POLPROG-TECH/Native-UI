import { useState, type ReactNode } from 'react';
import { Text as RNText } from 'react-native';
import {
  Box,
  HStack,
  ListItem,
  NativeUIProvider,
  Text,
  useTheme,
  VStack,
  type TypographyDensity,
} from '@polprog/native-ui';

/**
 * A bare nested provider falls back to the OS colour mode, so this one passes
 * the surrounding mode on and changes only the density.
 */
function DensityProvider({
  typography,
  children,
}: {
  typography: TypographyDensity;
  children: ReactNode;
}) {
  const { isDark } = useTheme();

  return (
    <NativeUIProvider config={{ typography, colorMode: isDark ? 'dark' : 'light' }}>
      {children}
    </NativeUIProvider>
  );
}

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

const SAMPLE = [
  { title: 'Profile', subtitle: 'Name, email, phone', icon: <EmojiIcon>👤</EmojiIcon> },
  {
    title: 'Notifications',
    subtitle: 'Push, email',
    value: 'On',
    icon: <EmojiIcon>🔔</EmojiIcon>,
  },
  { title: 'Privacy', subtitle: 'Permissions & data', icon: <EmojiIcon>🔒</EmojiIcon> },
  {
    title: 'Storage',
    subtitle: '2.3 GB of 5 GB used',
    value: '46%',
    icon: <EmojiIcon>💾</EmojiIcon>,
  },
];

function Column({ label, onPress }: { label: string; onPress: (title: string) => void }) {
  return (
    <VStack gap="sm" style={{ flex: 1, minWidth: 280 }}>
      <Text variant="label" color="textTertiary" style={{ paddingLeft: 16 }}>
        {label}
      </Text>
      <Box bg="surface" radius="lg" style={{ overflow: 'hidden' }}>
        {SAMPLE.map((item, idx) => (
          <ListItem
            key={item.title}
            title={item.title}
            subtitle={item.subtitle}
            value={item.value}
            icon={item.icon}
            onPress={() => onPress(item.title)}
            hideDivider={idx === SAMPLE.length - 1}
          />
        ))}
      </Box>
    </VStack>
  );
}

export function ListItemDensity() {
  const [lastAction, setLastAction] = useState('');

  return (
    <>
      <HStack gap="lg" align="flex-start" style={{ flexWrap: 'wrap' }}>
        <DensityProvider typography="regular">
          <Column label="REGULAR" onPress={setLastAction} />
        </DensityProvider>
        <DensityProvider typography="compact">
          <Column label="COMPACT" onPress={setLastAction} />
        </DensityProvider>
      </HStack>
      {lastAction !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Pressed: {lastAction}
        </Text>
      )}
    </>
  );
}

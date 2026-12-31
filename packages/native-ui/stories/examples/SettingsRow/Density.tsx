import { useState, type ReactNode } from 'react';
import {
  Box,
  HStack,
  NativeUIProvider,
  SettingsRow,
  SettingsSwitchRow,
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

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <VStack gap="xs">
      <Text variant="label" color="textTertiary" style={{ paddingLeft: 16 }}>
        {title}
      </Text>
      <Box bg="surface" radius="lg" style={{ overflow: 'hidden' }}>
        {children}
      </Box>
    </VStack>
  );
}

interface ColumnProps {
  label: string;
  onPress: (row: string) => void;
}

function Column({ label, onPress }: ColumnProps) {
  const [darkMode, setDarkMode] = useState(true);
  const [notifs, setNotifs] = useState(true);

  return (
    <VStack gap="md" style={{ flexGrow: 1, flexShrink: 1, flexBasis: 300 }}>
      <Text variant="label" color="textTertiary" style={{ paddingLeft: 16 }}>
        {label}
      </Text>

      <Group title="ACCOUNT">
        <SettingsRow
          label="Profile"
          icon="👤"
          value="Alex Doe"
          onPress={() => onPress('Profile')}
        />
        <SettingsRow
          label="Email"
          icon="✉️"
          value="alex@example.com"
          onPress={() => onPress('Email')}
        />
        <SettingsRow
          label="Subscription"
          icon="💎"
          value="Pro"
          onPress={() => onPress('Subscription')}
          isLast
        />
      </Group>

      <Group title="PREFERENCES">
        <SettingsRow
          label="Language"
          icon="🌐"
          value="English"
          onPress={() => onPress('Language')}
        />
        <SettingsSwitchRow
          label="Dark Mode"
          icon="🌙"
          value={darkMode}
          onValueChange={setDarkMode}
        />
        <SettingsSwitchRow
          label="Notifications"
          icon="🔔"
          value={notifs}
          onValueChange={setNotifs}
          isLast
        />
      </Group>
    </VStack>
  );
}

export function SettingsRowDensity() {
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

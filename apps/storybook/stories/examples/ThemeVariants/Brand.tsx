import { useState } from 'react';
import { View } from 'react-native';
import {
  brandTheme,
  Button,
  Card,
  Chip,
  Heading,
  HStack,
  NativeUIProvider,
  Switch,
  Text,
  useTheme,
  VStack,
} from '@polprog/native-ui';

function BrandPanel({ caption }: { caption: string }) {
  const theme = useTheme();
  const [entries, setEntries] = useState(0);
  const [category, setCategory] = useState('Selected');
  const [notifications, setNotifications] = useState(true);
  const addEntry = () => setEntries((count) => count + 1);

  return (
    <View
      style={{
        backgroundColor: theme.colors.background,
        borderColor: theme.colors.border,
        borderWidth: 1,
        borderRadius: 20,
        padding: 16,
        width: 320,
        maxWidth: '100%',
      }}
    >
      <VStack gap="md">
        <Text variant="overline" color="textSecondary">
          {caption}
        </Text>
        <HStack gap="sm">
          <Button title="Primary" onPress={addEntry} />
          <Button title="Secondary" variant="secondary" onPress={addEntry} />
        </HStack>
        <Card>
          <VStack gap="xs">
            <Heading level={3}>Monthly budget</Heading>
            <Text color="textSecondary">2,450 of 3,000</Text>
            <Button title="Add entry" onPress={addEntry} />
          </VStack>
        </Card>
        <HStack gap="sm">
          {['Selected', 'Default'].map((label) => (
            <Chip
              key={label}
              label={label}
              selected={category === label}
              onPress={() => setCategory(label)}
            />
          ))}
        </HStack>
        <Switch value={notifications} onValueChange={setNotifications} label="Notifications" />
        {entries > 0 && (
          <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
            Entries added: {entries}
          </Text>
        )}
      </VStack>
    </View>
  );
}

export function ThemeVariantsBrand() {
  return (
    <View
      style={{
        flexDirection: 'row',
        gap: 24,
        alignItems: 'flex-start',
        flexWrap: 'wrap',
        padding: 16,
      }}
    >
      <NativeUIProvider config={{ ...brandTheme('#F97316'), colorMode: 'light' }}>
        <BrandPanel caption="Orange · light" />
      </NativeUIProvider>
      <NativeUIProvider config={{ ...brandTheme('#F97316'), colorMode: 'dark' }}>
        <BrandPanel caption="Orange · dark" />
      </NativeUIProvider>
      <NativeUIProvider config={{ ...brandTheme('#0D9488'), colorMode: 'light' }}>
        <BrandPanel caption="Teal · light" />
      </NativeUIProvider>
      <NativeUIProvider config={{ ...brandTheme('#0D9488'), colorMode: 'dark' }}>
        <BrandPanel caption="Teal · dark" />
      </NativeUIProvider>
    </View>
  );
}

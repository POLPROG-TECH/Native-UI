import { useState, type ReactNode } from 'react';
import { View } from 'react-native';
import {
  Badge,
  Button,
  Card,
  HStack,
  NativeUIProvider,
  SegmentedControl,
  Stepper,
  Switch,
  Text,
  useTheme,
  VStack,
  type MotionPreset,
} from '@polprog/native-ui';

const PERIODS = [
  { value: 'day', label: 'Day' },
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' },
];

const CHARACTERS: { motion: MotionPreset; note: string }[] = [
  { motion: 'calm', note: 'Nothing swings past its end' },
  { motion: 'balanced', note: 'Small elements bounce a little' },
  { motion: 'lively', note: 'Everything bounces' },
];

/** Keeps the mode, the language and the reduced motion of the app around it. */
function Character({ motion, children }: { motion: MotionPreset; children: ReactNode }) {
  const { isDark, labels, locale, reduceAnimations } = useTheme();
  const colorMode = isDark ? 'dark' : 'light';

  return (
    <NativeUIProvider
      config={{ theme: 'lumen', motion, colorMode, labels, locale, reduceAnimations }}
    >
      {children}
    </NativeUIProvider>
  );
}

function Controls({ name, note }: { name: string; note: string }) {
  const [period, setPeriod] = useState('day');
  const [guests, setGuests] = useState(2);
  const [isOnline, setIsOnline] = useState(true);

  return (
    <Card style={{ flexGrow: 1, flexBasis: 260 }}>
      <VStack gap="md">
        <VStack gap="2xs">
          <HStack gap="sm" align="center">
            <Text variant="label">{name}</Text>
            <Badge count={guests} hideZero={false} />
          </HStack>
          <Text variant="bodySmall" color="textSecondary">
            {note}
          </Text>
        </VStack>
        <SegmentedControl
          options={PERIODS}
          value={period}
          onChange={setPeriod}
          accessibilityLabel={`Period, ${name}`}
        />
        <Stepper
          value={guests}
          onChange={setGuests}
          max={9}
          accessibilityLabel={`Guests, ${name}`}
        />
        <Switch value={isOnline} onValueChange={setIsOnline} label={`Online, ${name}`} />
        <Button title="Press me" onPress={() => setGuests((count) => (count + 1) % 10)} />
      </VStack>
    </Card>
  );
}

export function MotionCharacters() {
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 16 }}>
      {CHARACTERS.map(({ motion, note }) => (
        <Character key={motion} motion={motion}>
          <Controls name={motion} note={note} />
        </Character>
      ))}
    </View>
  );
}

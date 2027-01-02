import { HStack, PressableScale, SystemIcon, Text, useTheme, VStack } from '@polprog/native-ui';
import { StyleSheet } from 'react-native';
import { decimalSeparator } from '../shared/money';
import { PAD_KEY, PAD_ROWS } from './payment';

const KEY_HEIGHT = 56;

const KEY_NAMES: Record<string, string> = {
  [PAD_KEY.separator]: 'Decimal point',
  [PAD_KEY.erase]: 'Erase',
};

interface PadKeyProps {
  name: string;
  onPress: () => void;
}

function PadKey({ name, onPress }: PadKeyProps) {
  const { borderRadius, colors, iconSize, locale } = useTheme();

  return (
    <PressableScale
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={KEY_NAMES[name] ?? name}
      testID={`pad-${name}`}
      style={[
        styles.key,
        { backgroundColor: colors.surfaceSecondary, borderRadius: borderRadius.lg },
      ]}
    >
      {name === PAD_KEY.erase ? (
        <SystemIcon name="chevronLeft" size={iconSize.md} />
      ) : (
        <Text variant="h2">{name === PAD_KEY.separator ? decimalSeparator(locale) : name}</Text>
      )}
    </PressableScale>
  );
}

export function AmountPad({ onKey }: { onKey: (key: string) => void }) {
  return (
    <VStack gap="sm">
      {PAD_ROWS.map((row) => (
        <HStack key={row.join('')} gap="sm" style={styles.row}>
          {row.map((name) => (
            <PadKey key={name} name={name} onPress={() => onKey(name)} />
          ))}
        </HStack>
      ))}
    </VStack>
  );
}

const styles = StyleSheet.create({
  key: {
    alignItems: 'center',
    flex: 1,
    height: KEY_HEIGHT,
    justifyContent: 'center',
  },
  /* So does the keypad of a phone. */
  row: {
    direction: 'ltr',
  },
});

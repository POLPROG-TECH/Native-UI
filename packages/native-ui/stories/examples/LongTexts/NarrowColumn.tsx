import { useState } from 'react';
import {
  Button,
  Chip,
  ListItem,
  PinInput,
  Stepper,
  SystemIcon,
  useTheme,
  VStack,
} from '@polprog/native-ui';

const ignore = () => undefined;

export function LongTextsNarrowColumn() {
  const { colors, iconSize } = useTheme();
  const [days, setDays] = useState(3);
  const [code, setCode] = useState('4829');

  return (
    <VStack gap="md" style={{ width: 288 }} testID="narrow-column">
      <Button
        title="Save the changes and tell everyone in the team"
        icon={<SystemIcon name="check" size={iconSize.sm} color={colors.onPrimary} />}
        onPress={ignore}
      />
      <Chip
        label="Reports that wait for the approval of a manager"
        icon={({ color, size }) => <SystemIcon name="info" color={color} size={size} />}
        onPress={ignore}
      />
      <ListItem
        title="Address"
        value="Plac Defilad 1, 00-901 Warsaw, second floor"
        onPress={ignore}
      />
      <Stepper
        accessibilityLabel="Reminder"
        value={days}
        onChange={setDays}
        min={1}
        formatValue={(value) => `${value} days before the end of the month`}
      />
      <PinInput accessibilityLabel="Backup code" length={8} value={code} onChangeText={setCode} />
    </VStack>
  );
}

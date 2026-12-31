import { useState } from 'react';
import { SegmentedControl, Text, VStack } from '@polprog/native-ui';

const MODES = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'system', label: 'System' },
] as const;

type ThemeMode = (typeof MODES)[number]['value'];

export function SegmentedControlDisabled() {
  const [mode, setMode] = useState<ThemeMode>('system');

  return (
    <VStack gap="sm">
      <SegmentedControl
        accessibilityLabel="Theme"
        options={MODES}
        value={mode}
        onChange={setMode}
        disabled
      />
      <Text variant="caption" color="textTertiary">
        Selected: {mode}
      </Text>
    </VStack>
  );
}

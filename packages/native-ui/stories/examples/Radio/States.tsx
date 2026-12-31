import { useState } from 'react';
import { Radio, VStack } from '@polprog/native-ui';

const OPTIONS = [
  { value: 'first', label: 'Unselected' },
  { value: 'second', label: 'Selected' },
] as const;

const LOCKED_OPTIONS = [
  { value: 'third', label: 'Disabled (unselected)' },
  { value: 'fourth', label: 'Disabled (selected)' },
] as const;

type Option = (typeof OPTIONS)[number]['value'];
type LockedOption = (typeof LOCKED_OPTIONS)[number]['value'];

export function RadioStates() {
  const [selected, setSelected] = useState<Option>('second');
  const [lockedSelection, setLockedSelection] = useState<LockedOption>('fourth');

  return (
    <VStack gap="md">
      {OPTIONS.map(({ value, label }) => (
        <Radio
          key={value}
          selected={selected === value}
          label={label}
          onPress={() => setSelected(value)}
        />
      ))}
      {LOCKED_OPTIONS.map(({ value, label }) => (
        <Radio
          key={value}
          selected={lockedSelection === value}
          label={label}
          disabled
          onPress={() => setLockedSelection(value)}
        />
      ))}
    </VStack>
  );
}

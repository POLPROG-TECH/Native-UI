import { useState } from 'react';
import { Chip, ChipGroup } from '@polprog/native-ui';

const CATEGORIES = [
  { label: 'Food', icon: '🍕' },
  { label: 'Transport', icon: '🚗' },
  { label: 'Shopping', icon: '🛍️' },
  { label: 'Health', icon: '💊' },
] as const;

type Category = (typeof CATEGORIES)[number]['label'];

export function ChipWithIcons() {
  const [selected, setSelected] = useState<Category>('Transport');

  return (
    <ChipGroup>
      {CATEGORIES.map(({ label, icon }) => (
        <Chip
          key={label}
          label={label}
          icon={icon}
          selected={selected === label}
          onPress={() => setSelected(label)}
        />
      ))}
    </ChipGroup>
  );
}

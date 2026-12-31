import { useState } from 'react';
import { Chip, ChipGroup, Text, VStack } from '@polprog/native-ui';

const CATEGORIES = [
  '🍕 Food',
  '🚗 Transport',
  '🛍️ Shopping',
  '🎬 Entertainment',
  '💊 Health',
  '📚 Education',
  '🏠 Housing',
  '💼 Business',
] as const;

type Category = (typeof CATEGORIES)[number];

export function ChipMultiSelect() {
  const [selected, setSelected] = useState<ReadonlySet<Category>>(new Set(['🍕 Food']));

  const toggle = (category: Category) => {
    setSelected((previous) => {
      const next = new Set(previous);

      if (next.has(category)) {
        next.delete(category);
      } else {
        next.add(category);
      }

      return next;
    });
  };

  return (
    <VStack gap="sm" style={{ maxWidth: 400 }}>
      <Text variant="label">Categories</Text>
      <ChipGroup>
        {CATEGORIES.map((category) => (
          <Chip
            key={category}
            label={category}
            selected={selected.has(category)}
            onPress={() => toggle(category)}
          />
        ))}
      </ChipGroup>
      <Text variant="caption" color="textTertiary">
        Selected: {selected.size} of {CATEGORIES.length}
      </Text>
    </VStack>
  );
}

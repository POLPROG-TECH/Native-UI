import { useState } from 'react';
import { Chip, ChipGroup, Text, VStack } from '@polprog/native-ui';

const SIZES = [
  { size: 'sm', caption: 'Small' },
  { size: 'md', caption: 'Medium (default)' },
] as const;
const TAGS = ['Tag A', 'Tag B'] as const;

type Tag = (typeof TAGS)[number];

export function ChipSizes() {
  const [selected, setSelected] = useState<Tag>('Tag A');

  return (
    <VStack gap="md">
      {SIZES.map(({ size, caption }) => (
        <VStack key={size} gap="xs">
          <Text variant="caption" color="textTertiary">
            {caption}
          </Text>
          <ChipGroup>
            {TAGS.map((tag) => (
              <Chip
                key={tag}
                label={tag}
                size={size}
                selected={selected === tag}
                onPress={() => setSelected(tag)}
              />
            ))}
          </ChipGroup>
        </VStack>
      ))}
    </VStack>
  );
}

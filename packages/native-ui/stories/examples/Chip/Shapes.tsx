import { useState } from 'react';
import { Chip, ChipGroup, Text, VStack } from '@polprog/native-ui';

const SHAPES = [
  { shape: 'pill', caption: 'shape="pill" (default)' },
  { shape: 'rounded', caption: 'shape="rounded"' },
  { shape: 'square', caption: 'shape="square"' },
] as const;
const TAGS = ['Food', 'Travel', 'Work'] as const;

type Tag = (typeof TAGS)[number];

export function ChipShapes() {
  const [selected, setSelected] = useState<Tag>('Travel');

  return (
    <VStack gap="md">
      {SHAPES.map(({ shape, caption }) => (
        <VStack key={shape} gap="xs">
          <Text variant="caption" color="textTertiary">
            {caption}
          </Text>
          <ChipGroup>
            {TAGS.map((tag) => (
              <Chip
                key={tag}
                label={tag}
                shape={shape}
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

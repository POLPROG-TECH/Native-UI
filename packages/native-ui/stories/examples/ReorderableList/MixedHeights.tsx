import { useState } from 'react';
import { Box, Card, HStack, ReorderableList, Text, VStack } from '@polprog/native-ui';

const STEPS = [
  { id: 'dough', title: 'Mix the dough', text: 'Flour, water, salt and a spoon of olive oil.' },
  { id: 'rest', title: 'Let it rest', text: '' },
  {
    id: 'sauce',
    title: 'Make the sauce',
    text: 'Peeled tomatoes, a clove of garlic and basil. Cook it slowly for twenty minutes and add salt at the end.',
  },
  { id: 'bake', title: 'Bake', text: 'As hot as the oven goes.' },
];

/** Rows of different heights: the others make exactly as much room as the row needs. */
export function ReorderableListMixedHeights() {
  const [steps, setSteps] = useState(STEPS);

  return (
    <Box style={{ maxWidth: 400 }}>
      <ReorderableList
        data={steps}
        keyExtractor={({ id }) => id}
        itemLabel={({ title }) => title}
        renderItem={({ title, text }, { handle, index }) => (
          <Card>
            <HStack gap="md" align="center">
              <VStack gap="xs" style={{ flex: 1 }}>
                <Text variant="bodyLarge">{`${index + 1}. ${title}`}</Text>
                {text !== '' && <Text color="textSecondary">{text}</Text>}
              </VStack>
              {handle}
            </HStack>
          </Card>
        )}
        onReorder={setSteps}
      />
    </Box>
  );
}

import { useState } from 'react';
import { AnimatedList, Box, Card, Text } from '@polprog/native-ui';

const NOTES = [
  {
    id: 'trip',
    title: 'Trip to the lake',
    text: 'Two tents, the small stove and the maps. The boat is booked from ten on Saturday, and the key is at the kiosk next to the pier.',
  },
  {
    id: 'garden',
    title: 'Garden',
    text: 'The tomatoes need a new place with more sun. Ask Ola about the compost.',
  },
  { id: 'books', title: 'Books', text: 'Return both to the library before the end of the month.' },
];

/** A row that grows pushes the ones below it down. */
export function AnimatedListChangingHeights() {
  const [open, setOpen] = useState('');

  return (
    <Box style={{ maxWidth: 400 }}>
      <AnimatedList
        data={NOTES}
        keyExtractor={({ id }) => id}
        renderItem={({ id, title, text }) => (
          <Card onPress={() => setOpen(open === id ? '' : id)}>
            <Text variant="bodyLarge">{title}</Text>
            <Text color="textSecondary" numberOfLines={open === id ? undefined : 1}>
              {text}
            </Text>
          </Card>
        )}
      />
    </Box>
  );
}

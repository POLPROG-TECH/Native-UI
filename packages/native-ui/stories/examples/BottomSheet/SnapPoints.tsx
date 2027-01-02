import { useState } from 'react';
import { BottomSheet, Button, ListItem, Text } from '@polprog/native-ui';

const PLACES = [
  { name: 'Bakery', distance: '120 m' },
  { name: 'Coffee bar', distance: '200 m' },
  { name: 'Bookshop', distance: '350 m' },
  { name: 'Pharmacy', distance: '400 m' },
  { name: 'Flower shop', distance: '550 m' },
  { name: 'Bicycle repair', distance: '700 m' },
  { name: 'Library', distance: '850 m' },
  { name: 'Post office', distance: '900 m' },
  { name: 'Swimming pool', distance: '1.2 km' },
  { name: 'Cinema', distance: '1.4 km' },
];

const SNAP_POINTS = ['45%', '90%'] as const;

export function BottomSheetSnapPoints() {
  const [visible, setVisible] = useState(false);

  return (
    <>
      <Button title="Show places nearby" onPress={() => setVisible(true)} />
      <BottomSheet
        visible={visible}
        onClose={() => setVisible(false)}
        snapPoints={SNAP_POINTS}
        testID="places"
      >
        <BottomSheet.Header>
          <Text variant="h3">Places nearby</Text>
        </BottomSheet.Header>
        <BottomSheet.ScrollView>
          {PLACES.map(({ name, distance }) => (
            <ListItem key={name} title={name} subtitle={distance} />
          ))}
        </BottomSheet.ScrollView>
        <BottomSheet.Footer>
          <Button title="Done" onPress={() => setVisible(false)} />
        </BottomSheet.Footer>
      </BottomSheet>
    </>
  );
}

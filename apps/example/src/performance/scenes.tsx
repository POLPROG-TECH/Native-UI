import {
  AnimatedList,
  BottomSheet,
  Button,
  ListItem,
  ReorderableList,
  Slider,
  SwipeableRow,
  Text,
  VStack,
} from '@polprog/native-ui';
import { useState, type ComponentType } from 'react';

const ROWS = ['Daily', 'Savings', 'Travel', 'Joint', 'Reserve'];
const PLACES = Array.from({ length: 30 }, (_place, index) => `Place ${index + 1}`);
const SNAP_POINTS = ['40%', '85%'] as const;

const keyOf = (name: string) => name;

function SheetScene() {
  const [visible, setVisible] = useState(false);

  return (
    <>
      <Button title="Open the sheet" testID="perf-start" onPress={() => setVisible(true)} />
      <BottomSheet visible={visible} onClose={() => setVisible(false)} snapPoints={SNAP_POINTS}>
        <BottomSheet.Header>
          <Text variant="h3">Places nearby</Text>
        </BottomSheet.Header>
        <BottomSheet.ScrollView>
          {PLACES.map((name) => (
            <ListItem key={name} title={name} />
          ))}
        </BottomSheet.ScrollView>
      </BottomSheet>
    </>
  );
}

function SliderScene() {
  const [value, setValue] = useState(20);

  return (
    <VStack gap="md">
      <Slider
        testID="perf-slider"
        accessibilityLabel="Volume"
        value={value}
        onValueChange={setValue}
        maximumValue={100}
      />
      <Text>{Math.round(value)}</Text>
    </VStack>
  );
}

function SwipeScene() {
  return (
    <SwipeableRow
      testID="perf-swipe"
      fullSwipe={false}
      trailingActions={[
        { id: 'archive', label: 'Archive', tone: 'success', onPress: () => undefined },
        { id: 'delete', label: 'Delete', tone: 'danger', onPress: () => undefined },
      ]}
    >
      <ListItem title="Invoice 2026/12" subtitle="Due in 3 days" omitSpacing />
    </SwipeableRow>
  );
}

function ReorderScene() {
  const [rows, setRows] = useState(ROWS);

  return (
    <ReorderableList
      data={rows}
      keyExtractor={keyOf}
      itemLabel={keyOf}
      renderItem={(name, { handle }) => <ListItem title={name} trailing={handle} omitSpacing />}
      onReorder={setRows}
    />
  );
}

function ListScene() {
  const [rows, setRows] = useState(ROWS);

  return (
    <VStack gap="md">
      <Button
        title="Turn around"
        testID="perf-start"
        onPress={() => setRows([...rows].reverse())}
      />
      <AnimatedList
        data={rows}
        keyExtractor={keyOf}
        renderItem={(name) => <ListItem title={name} omitSpacing />}
      />
    </VStack>
  );
}

export interface Scene {
  id: string;
  title: string;
  Content: ComponentType;
}

/** `scripts/measure-motion.mjs` finds them by `id` and knows what to do with each. */
export const SCENES: ReadonlyArray<Scene> = [
  { id: 'sheet', title: 'Sheet', Content: SheetScene },
  { id: 'slider', title: 'Slider', Content: SliderScene },
  { id: 'swipe', title: 'Swipe', Content: SwipeScene },
  { id: 'reorder', title: 'Reorder', Content: ReorderScene },
  { id: 'list', title: 'List', Content: ListScene },
];

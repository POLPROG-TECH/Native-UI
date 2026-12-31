import { useState } from 'react';
import { BottomSheet, Button, Chip, ChipGroup, Text, VStack } from '@polprog/native-ui';

const CATEGORIES = ['🍕 Food', '🚗 Transport', '🛍️ Shopping', '🎬 Fun'] as const;
const STATUSES = ['Paid', 'Pending', 'Overdue'] as const;

type Filter = (typeof CATEGORIES | typeof STATUSES)[number];

export function BottomSheetFilterSheet() {
  const [visible, setVisible] = useState(false);
  const [selected, setSelected] = useState<Filter[]>(['🍕 Food', 'Paid', 'Overdue']);
  const [applied, setApplied] = useState('');

  const toggle = (filter: Filter) => {
    setSelected((current) =>
      current.includes(filter) ? current.filter((item) => item !== filter) : [...current, filter],
    );
  };

  const apply = () => {
    setApplied(selected.join(', ') || 'none');
    setVisible(false);
  };

  const renderChips = (filters: ReadonlyArray<Filter>) =>
    filters.map((filter) => (
      <Chip
        key={filter}
        label={filter}
        selected={selected.includes(filter)}
        onPress={() => toggle(filter)}
      />
    ));

  return (
    <>
      <Button title="Open Bottom Sheet" onPress={() => setVisible(true)} />
      {applied !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Applied filters: {applied}
        </Text>
      )}
      <BottomSheet visible={visible} onClose={() => setVisible(false)} accessibilityLabel="Filters">
        <VStack gap="lg" style={{ padding: 16 }}>
          <Text variant="h2">Filters</Text>
          <VStack gap="sm">
            <Text variant="label">Category</Text>
            <ChipGroup>{renderChips(CATEGORIES)}</ChipGroup>
          </VStack>
          <VStack gap="sm">
            <Text variant="label">Status</Text>
            <ChipGroup>{renderChips(STATUSES)}</ChipGroup>
          </VStack>
          <Button title="Apply Filters" onPress={apply} fullWidth />
        </VStack>
      </BottomSheet>
    </>
  );
}

import { useState } from 'react';
import { DateRangePickerInput, Text, VStack } from '@polprog/native-ui';

export function DateRangePickerInputWithValues() {
  const [projectTimeline, setProjectTimeline] = useState({
    start: '2024-03-01',
    end: '2024-09-30',
  });

  return (
    <VStack gap="md" style={{ maxWidth: 480 }}>
      <DateRangePickerInput
        label="Project timeline"
        value={projectTimeline}
        onChange={setProjectTimeline}
      />
      <Text variant="caption" color="textTertiary">
        Default start/end labels are used when not specified
      </Text>
    </VStack>
  );
}

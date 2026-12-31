import { useState } from 'react';
import { Box, Button, Heading, HStack, Radio, Select, Text, VStack } from '@polprog/native-ui';

const PERIODS = [
  { value: 'week', label: 'This Week' },
  { value: 'month', label: 'This Month' },
  { value: 'year', label: 'This Year' },
  { value: 'all', label: 'All Time' },
] as const;

type Period = (typeof PERIODS)[number]['value'];

const DEFAULT_PERIOD: Period = 'month';

export function FormsFilterPanel() {
  const [category, setCategory] = useState('');
  const [applied, setApplied] = useState('');
  const [period, setPeriod] = useState<Period>(DEFAULT_PERIOD);

  const reset = () => {
    setCategory('');
    setPeriod(DEFAULT_PERIOD);
    setApplied('Filters reset.');
  };

  return (
    <VStack gap="lg" style={{ maxWidth: 420 }}>
      <Heading level={3}>Filter Entries</Heading>
      <VStack gap="md">
        <Select
          label="Category"
          placeholder="All categories"
          value={category}
          onChange={setCategory}
          options={[
            { label: 'Food & Drinks', value: 'food' },
            { label: 'Transport', value: 'transport' },
            { label: 'Housing', value: 'housing' },
          ]}
        />
        <Text variant="label" color="textSecondary">
          Time Period
        </Text>
        <VStack gap="sm">
          {PERIODS.map(({ value, label }) => (
            <Radio
              key={value}
              label={label}
              selected={period === value}
              onPress={() => setPeriod(value)}
            />
          ))}
        </VStack>
      </VStack>
      <HStack gap="md">
        <Box style={{ flex: 1 }}>
          <Button title="Reset" variant="outline" onPress={reset} />
        </Box>
        <Box style={{ flex: 1 }}>
          <Button
            title="Apply"
            onPress={() => setApplied(`Applied: ${category || 'all categories'}, ${period}`)}
          />
        </Box>
      </HStack>
      {applied !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          {applied}
        </Text>
      )}
    </VStack>
  );
}

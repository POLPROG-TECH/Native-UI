import { HStack, ProgressBar, Text, VStack, type ProgressBarColor } from '@polprog/native-ui';

const BUDGETS = [
  { category: '🍕 Food', spent: 450, budget: 600 },
  { category: '🚗 Transport', spent: 280, budget: 300 },
  { category: '🛍️ Shopping', spent: 520, budget: 400 },
  { category: '🎬 Entertainment', spent: 80, budget: 200 },
];

const WARNING_RATIO = 0.8;

function barColor(ratio: number): ProgressBarColor {
  if (ratio > 1) {
    return 'error';
  }

  return ratio > WARNING_RATIO ? 'warning' : 'success';
}

export function ProgressBarBudgetExample() {
  return (
    <VStack gap="lg" style={{ maxWidth: 400 }}>
      {BUDGETS.map(({ category, spent, budget }) => {
        const ratio = spent / budget;

        return (
          <VStack key={category} gap="xs">
            <HStack justify="space-between">
              <Text variant="label">{category}</Text>
              <Text variant="monoSmall" color={ratio > 1 ? 'error' : 'textPrimary'}>
                €{spent} / €{budget}
              </Text>
            </HStack>
            <ProgressBar
              value={Math.min(ratio, 1)}
              color={barColor(ratio)}
              accessibilityLabel={category}
            />
          </VStack>
        );
      })}
    </VStack>
  );
}

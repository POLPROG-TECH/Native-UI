import { useState } from 'react';
import { Button, Card, HStack, ProgressBar, Section, Text, VStack } from '@polprog/native-ui';

export function ListsAndDataCategorySummary() {
  const [lastAction, setLastAction] = useState('');

  return (
    <>
      <Section
        title="Budget Overview"
        action={
          <Button
            title="Details"
            variant="ghost"
            size="sm"
            onPress={() => setLastAction('Details')}
          />
        }
        style={{ maxWidth: 420 }}
      >
        <Card>
          <VStack gap="lg">
            {[
              { name: 'Food & Drinks', spent: 340, budget: 500 },
              { name: 'Transport', spent: 120, budget: 200 },
              { name: 'Housing', spent: 1200, budget: 1200 },
              { name: 'Entertainment', spent: 45, budget: 150 },
            ].map(({ name, spent, budget }) => (
              <VStack key={name} gap="xs">
                <HStack justify="space-between">
                  <Text variant="bodySmall">{name}</Text>
                  <Text variant="bodySmall" color="textSecondary">
                    €{spent} / €{budget}
                  </Text>
                </HStack>
                <ProgressBar value={spent / budget} accessibilityLabel={name} />
              </VStack>
            ))}
          </VStack>
        </Card>
      </Section>
      {lastAction !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Pressed: {lastAction}
        </Text>
      )}
    </>
  );
}

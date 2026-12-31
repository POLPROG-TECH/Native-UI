import { useState } from 'react';
import { Button, Card, Section, Text, VStack } from '@polprog/native-ui';

export function SectionMultipleSections() {
  const [lastAction, setLastAction] = useState('');

  return (
    <VStack gap="xl" style={{ maxWidth: 400 }}>
      <Section
        title="This Month"
        action={
          <Button
            title="Details"
            variant="ghost"
            size="sm"
            onPress={() => setLastAction('Details')}
          />
        }
      >
        <Card>
          <VStack gap="xs">
            <Text variant="mono">€2,450.00</Text>
            <Text variant="bodySmall" color="textSecondary">
              Total spending
            </Text>
          </VStack>
        </Card>
      </Section>
      <Section title="Categories">
        <Card>
          <Text variant="body" color="textSecondary">
            Category breakdown chart...
          </Text>
        </Card>
      </Section>
      <Section title="Recent">
        <VStack gap="sm">
          <Card>
            <Text variant="body">Entry 1</Text>
          </Card>
          <Card>
            <Text variant="body">Entry 2</Text>
          </Card>
        </VStack>
      </Section>
      {lastAction !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Pressed: {lastAction}
        </Text>
      )}
    </VStack>
  );
}

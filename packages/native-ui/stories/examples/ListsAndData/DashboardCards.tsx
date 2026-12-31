import { useState } from 'react';
import {
  Box,
  Button,
  Card,
  Chip,
  HStack,
  ProgressBar,
  Section,
  Text,
  VStack,
} from '@polprog/native-ui';

export function ListsAndDataDashboardCards() {
  const [lastAction, setLastAction] = useState('');

  return (
    <VStack gap="lg" style={{ maxWidth: 420 }}>
      <Section title="This Month">
        <Card>
          <VStack gap="sm">
            <Text variant="bodySmall" color="textSecondary">
              Total Spending
            </Text>
            <Text variant="mono" style={{ fontSize: 32 }}>
              €2,847.30
            </Text>
            <HStack gap="sm">
              <Chip label="On Track" selected />
              <Text variant="bodySmall" color="textSecondary" style={{ flexShrink: 1 }}>
                Budget: €3,500
              </Text>
            </HStack>
            <ProgressBar value={0.81} accessibilityLabel="Budget used this month" />
          </VStack>
        </Card>
      </Section>
      <Section title="Quick Actions">
        <HStack gap="md">
          <Box style={{ flex: 1 }}>
            <Button title="Add Entry" onPress={() => setLastAction('Add Entry')} />
          </Box>
          <Box style={{ flex: 1 }}>
            <Button title="Reports" variant="outline" onPress={() => setLastAction('Reports')} />
          </Box>
        </HStack>
      </Section>
      {lastAction !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Pressed: {lastAction}
        </Text>
      )}
    </VStack>
  );
}

import { useState } from 'react';
import {
  Badge,
  Box,
  Button,
  Card,
  Heading,
  HStack,
  Text,
  useTheme,
  VStack,
} from '@polprog/native-ui';

export function CardComplexContent() {
  const [lastAction, setLastAction] = useState('');

  const theme = useTheme();

  return (
    <VStack gap="lg" style={{ maxWidth: 400 }}>
      <Card>
        <VStack gap="md">
          <HStack justify="space-between">
            <Heading level={3}>Monthly Budget</Heading>
            <Badge count={3} variant="warning" />
          </HStack>
          <VStack gap="xs">
            <HStack justify="space-between">
              <Text variant="bodySmall" color="textSecondary">
                Spent
              </Text>
              <Text variant="mono">€2,450.00</Text>
            </HStack>
            <HStack justify="space-between">
              <Text variant="bodySmall" color="textSecondary">
                Budget
              </Text>
              <Text variant="mono" color="textTertiary">
                €3,000.00
              </Text>
            </HStack>
          </VStack>
          <HStack gap="sm" justify="flex-end">
            <Button
              title="Details"
              variant="ghost"
              size="sm"
              onPress={() => setLastAction('Details')}
            />
            <Button title="Add Entry" size="sm" onPress={() => setLastAction('Add Entry')} />
          </HStack>
        </VStack>
      </Card>
      <Card onPress={() => setLastAction('Analytics')}>
        <HStack gap="md" align="center">
          <Box
            style={{
              width: 48,
              height: 48,
              borderRadius: 12,
              backgroundColor: theme.colors.primaryLight,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text variant="h2">📊</Text>
          </Box>
          <VStack gap="2xs" flex={1}>
            <Text variant="label">Analytics</Text>
            <Text variant="bodySmall" color="textSecondary">
              View spending trends and reports
            </Text>
          </VStack>
          <Text variant="body" color="textTertiary">
            ›
          </Text>
        </HStack>
      </Card>
      {lastAction !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Pressed: {lastAction}
        </Text>
      )}
    </VStack>
  );
}

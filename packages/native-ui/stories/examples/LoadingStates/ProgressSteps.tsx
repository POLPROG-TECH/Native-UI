import { Heading, HStack, ProgressBar, Text, VStack } from '@polprog/native-ui';

export function LoadingStatesProgressSteps() {
  return (
    <VStack gap="xl" style={{ maxWidth: 420 }}>
      <Heading level={3}>Progress Indicators</Heading>
      <VStack gap="lg">
        <VStack gap="xs">
          <HStack justify="space-between">
            <Text variant="bodySmall">Importing data...</Text>
            <Text variant="bodySmall" color="textSecondary">
              25%
            </Text>
          </HStack>
          <ProgressBar value={0.25} accessibilityLabel="Importing data" />
        </VStack>
        <VStack gap="xs">
          <HStack justify="space-between">
            <Text variant="bodySmall">Monthly budget</Text>
            <Text variant="bodySmall" color="textSecondary">
              €2,100 / €3,000
            </Text>
          </HStack>
          <ProgressBar value={0.7} accessibilityLabel="Monthly budget" />
        </VStack>
        <VStack gap="xs">
          <HStack justify="space-between">
            <Text variant="bodySmall">Storage used</Text>
            <Text variant="bodySmall" color="error">
              92% - Almost full
            </Text>
          </HStack>
          <ProgressBar value={0.92} color="error" accessibilityLabel="Storage used" />
        </VStack>
      </VStack>
    </VStack>
  );
}

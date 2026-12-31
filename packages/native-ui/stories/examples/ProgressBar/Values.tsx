import { HStack, ProgressBar, Text, VStack } from '@polprog/native-ui';

export function ProgressBarValues() {
  return (
    <VStack gap="md" style={{ maxWidth: 400 }}>
      {[0, 0.25, 0.5, 0.75, 1].map((value) => (
        <HStack key={value} gap="sm" align="center">
          <Text variant="caption" color="textTertiary" style={{ width: 40, textAlign: 'right' }}>
            {Math.round(value * 100)}%
          </Text>
          <VStack flex={1}>
            <ProgressBar value={value} accessibilityLabel="Upload" />
          </VStack>
        </HStack>
      ))}
    </VStack>
  );
}

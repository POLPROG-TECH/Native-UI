import { HStack, ProgressBar, Text, VStack } from '@polprog/native-ui';

export function ProgressBarSemanticColors() {
  return (
    <VStack gap="md" style={{ maxWidth: 400 }}>
      {[
        { color: 'primary', label: 'Primary', value: 0.6 },
        { color: 'success', label: 'Success', value: 0.3 },
        { color: 'warning', label: 'Warning', value: 0.7 },
        { color: 'error', label: 'Error', value: 0.9 },
      ].map(({ color, label, value }) => (
        <VStack key={color} gap="xs">
          <HStack justify="space-between">
            <Text variant="labelSmall">{label}</Text>
            <Text variant="caption" color="textTertiary">
              {Math.round(value * 100)}%
            </Text>
          </HStack>
          <ProgressBar value={value} color={color} accessibilityLabel={label} />
        </VStack>
      ))}
    </VStack>
  );
}

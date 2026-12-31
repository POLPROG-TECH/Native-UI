import { ProgressBar, Text, VStack } from '@polprog/native-ui';

export function ProgressBarHeights() {
  return (
    <VStack gap="lg" style={{ maxWidth: 400 }}>
      {[2, 4, 8, 12, 16].map((height) => (
        <VStack key={height} gap="xs">
          <Text variant="caption" color="textTertiary">
            height={height}
          </Text>
          <ProgressBar
            value={0.6}
            height={height}
            accessibilityLabel={`Upload, ${height} points high`}
          />
        </VStack>
      ))}
    </VStack>
  );
}

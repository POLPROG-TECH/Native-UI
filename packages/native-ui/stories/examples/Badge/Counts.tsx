import { Badge, HStack, Text, VStack } from '@polprog/native-ui';

export function BadgeCounts() {
  return (
    <HStack gap="lg" wrap>
      {[undefined, 0, 1, 5, 42, 99, 100, 150].map((count) => (
        <VStack key={count ?? 'dot'} gap="xs" align="center">
          <Badge count={count} />
          <Text variant="caption" color="textTertiary">
            {count === undefined ? 'dot' : String(count)}
          </Text>
        </VStack>
      ))}
    </HStack>
  );
}

import { Badge, HStack, Text, VStack } from '@polprog/native-ui';

export function BadgeMaxOverflow() {
  return (
    <VStack gap="md">
      <HStack gap="lg">
        <VStack gap="xs" align="center">
          <Badge count={150} max={99} />
          <Text variant="caption" color="textTertiary">
            max=99 → "99+"
          </Text>
        </VStack>
        <VStack gap="xs" align="center">
          <Badge count={15} max={9} />
          <Text variant="caption" color="textTertiary">
            max=9 → "9+"
          </Text>
        </VStack>
        <VStack gap="xs" align="center">
          <Badge count={999} max={999} />
          <Text variant="caption" color="textTertiary">
            max=999
          </Text>
        </VStack>
      </HStack>
    </VStack>
  );
}

import { PaginationDots, Text, VStack } from '@polprog/native-ui';

export function PaginationDotsCustomSizes() {
  return (
    <VStack gap="lg">
      <VStack gap="xs">
        <Text variant="caption" color="textTertiary">
          Compact (dot 4 / active 12)
        </Text>
        <PaginationDots count={6} current={2} dotWidth={4} activeWidth={12} height={4} gap={4} />
      </VStack>
      <VStack gap="xs">
        <Text variant="caption" color="textTertiary">
          Default
        </Text>
        <PaginationDots count={6} current={2} />
      </VStack>
      <VStack gap="xs">
        <Text variant="caption" color="textTertiary">
          Oversized (dot 8 / active 28)
        </Text>
        <PaginationDots count={6} current={2} dotWidth={8} activeWidth={28} height={8} gap={10} />
      </VStack>
    </VStack>
  );
}

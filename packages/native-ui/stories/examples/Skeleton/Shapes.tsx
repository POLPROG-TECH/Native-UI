import { Skeleton, Text, VStack } from '@polprog/native-ui';

export function SkeletonShapes() {
  return (
    <VStack gap="lg">
      <VStack gap="xs">
        <Text variant="caption" color="textTertiary">
          Text line
        </Text>
        <Skeleton width={240} height={16} />
      </VStack>
      <VStack gap="xs">
        <Text variant="caption" color="textTertiary">
          Heading
        </Text>
        <Skeleton width={180} height={24} />
      </VStack>
      <VStack gap="xs">
        <Text variant="caption" color="textTertiary">
          Avatar (circle)
        </Text>
        <Skeleton width={48} height={48} borderRadius={24} />
      </VStack>
      <VStack gap="xs">
        <Text variant="caption" color="textTertiary">
          Card
        </Text>
        <Skeleton width="100%" height={120} borderRadius={14} />
      </VStack>
      <VStack gap="xs">
        <Text variant="caption" color="textTertiary">
          Button
        </Text>
        <Skeleton width={140} height={44} borderRadius={10} />
      </VStack>
    </VStack>
  );
}

import { HStack, Skeleton, VStack } from '@polprog/native-ui';

export function SkeletonListSkeleton() {
  return (
    <VStack gap="sm" style={{ maxWidth: 400 }}>
      {[1, 2, 3, 4].map((i) => (
        <HStack key={i} gap="md" align="center" style={{ paddingVertical: 8 }}>
          <Skeleton width={44} height={44} borderRadius={10} />
          <VStack gap="xs" flex={1}>
            <Skeleton width="70%" height={16} />
            <Skeleton width="40%" height={12} />
          </VStack>
          <Skeleton width={60} height={20} />
        </HStack>
      ))}
    </VStack>
  );
}

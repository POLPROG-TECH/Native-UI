import { Box, HStack, Skeleton, VStack } from '@polprog/native-ui';

export function SkeletonCardSkeleton() {
  return (
    <Box p="lg" bg="surface" radius="lg" elevation="sm" style={{ maxWidth: 360 }}>
      <VStack gap="md">
        <HStack gap="md" align="center">
          <Skeleton width={40} height={40} borderRadius={20} />
          <VStack gap="xs" flex={1}>
            <Skeleton width={120} height={16} />
            <Skeleton width={80} height={12} />
          </VStack>
        </HStack>
        <Skeleton width="100%" height={14} />
        <Skeleton width="80%" height={14} />
        <Skeleton width="60%" height={14} />
      </VStack>
    </Box>
  );
}

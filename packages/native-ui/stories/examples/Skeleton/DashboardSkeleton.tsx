import { Box, HStack, Skeleton, VStack } from '@polprog/native-ui';

export function SkeletonDashboardSkeleton() {
  return (
    <VStack gap="lg" style={{ maxWidth: 400 }}>
      <Box p="lg" bg="surface" radius="lg" elevation="sm">
        <VStack gap="sm">
          <Skeleton width={100} height={14} />
          <Skeleton width={180} height={32} />
        </VStack>
      </Box>
      <Box p="lg" bg="surface" radius="lg" elevation="sm">
        <VStack gap="md">
          <Skeleton width={140} height={18} />
          <Skeleton width="100%" height={8} borderRadius={4} />
          <HStack justify="space-between">
            <Skeleton width={80} height={14} />
            <Skeleton width={60} height={14} />
          </HStack>
        </VStack>
      </Box>
      <Box p="lg" bg="surface" radius="lg" elevation="sm">
        <VStack gap="md">
          <Skeleton width={120} height={18} />
          {[1, 2, 3].map((i) => (
            <HStack key={i} gap="sm" align="center">
              <Skeleton width={32} height={32} borderRadius={8} />
              <Skeleton width="60%" height={14} />
              <VStack flex={1} align="flex-end">
                <Skeleton width={50} height={14} />
              </VStack>
            </HStack>
          ))}
        </VStack>
      </Box>
    </VStack>
  );
}

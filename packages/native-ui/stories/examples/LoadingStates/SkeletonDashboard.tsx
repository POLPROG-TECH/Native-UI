import { Card, HStack, Skeleton, VStack } from '@polprog/native-ui';

export function LoadingStatesSkeletonDashboard() {
  return (
    <VStack gap="lg" style={{ maxWidth: 420 }}>
      <Skeleton width="40%" height={28} borderRadius={6} />
      <Card>
        <VStack gap="sm">
          <Skeleton width="50%" height={14} borderRadius={4} />
          <Skeleton width="70%" height={32} borderRadius={6} />
          <Skeleton width="100%" height={8} borderRadius={4} />
        </VStack>
      </Card>
      <Card>
        <VStack gap="md">
          {[1, 2, 3].map((i) => (
            <VStack key={i} gap="xs">
              <HStack justify="space-between">
                <Skeleton width="35%" height={14} borderRadius={4} />
                <Skeleton width="20%" height={14} borderRadius={4} />
              </HStack>
              <Skeleton width="100%" height={8} borderRadius={4} />
            </VStack>
          ))}
        </VStack>
      </Card>
    </VStack>
  );
}

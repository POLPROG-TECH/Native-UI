import { Heading, HStack, Skeleton, VStack } from '@polprog/native-ui';

export function LoadingStatesSkeletonListLoading() {
  return (
    <VStack gap="md" style={{ maxWidth: 420 }}>
      <Heading level={3}>Recent Entries</Heading>
      {[1, 2, 3, 4, 5].map((i) => (
        <HStack key={i} gap="md" align="center">
          <Skeleton width={40} height={40} borderRadius={10} />
          <VStack gap="xs" style={{ flex: 1 }}>
            <Skeleton width="60%" height={16} borderRadius={4} />
            <Skeleton width="30%" height={12} borderRadius={4} />
          </VStack>
          <Skeleton width={60} height={16} borderRadius={4} />
        </HStack>
      ))}
    </VStack>
  );
}

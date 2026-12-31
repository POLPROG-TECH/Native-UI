import { PaginationDots, VStack } from '@polprog/native-ui';

export function PaginationDotsCustomColors() {
  return (
    <VStack gap="md">
      <PaginationDots count={4} current={1} activeColor="#EF4444" color="#FCA5A5" />
      <PaginationDots count={4} current={2} activeColor="#10B981" color="#A7F3D0" />
      <PaginationDots count={4} current={3} activeColor="#F59E0B" color="#FDE68A" />
    </VStack>
  );
}

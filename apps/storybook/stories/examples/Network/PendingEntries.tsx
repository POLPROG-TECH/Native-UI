import { useEffect, useState } from 'react';
import { Heading, HStack, Skeleton, Spinner, Text, VStack } from '@polprog/native-ui';

/** Your endpoint. The skeleton stays until it answers. */
const ENTRIES_URL = 'https://api.example.com/entries';
const SKELETON_ROWS = [1, 2, 3, 4];

function useIsPending() {
  const [pending, setPending] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    const finish = () => {
      if (!controller.signal.aborted) {
        setPending(false);
      }
    };

    fetch(ENTRIES_URL, { signal: controller.signal }).then(finish, finish);

    return () => controller.abort();
  }, []);

  return pending;
}

export function PendingEntries() {
  const pending = useIsPending();

  if (!pending) {
    return <Text variant="body">The request has finished.</Text>;
  }

  return (
    <VStack gap="md" style={{ maxWidth: 420 }}>
      <Spinner />
      <VStack gap="md" style={{ maxWidth: 420 }}>
        <Heading level={3}>Recent entries</Heading>
        {SKELETON_ROWS.map((row) => (
          <HStack key={row} gap="md" align="center">
            <Skeleton width={40} height={40} borderRadius={10} />
            <VStack gap="xs" style={{ flex: 1 }}>
              <Skeleton width="60%" height={16} borderRadius={4} />
              <Skeleton width="30%" height={12} borderRadius={4} />
            </VStack>
            <Skeleton width={60} height={16} borderRadius={4} />
          </HStack>
        ))}
      </VStack>
    </VStack>
  );
}

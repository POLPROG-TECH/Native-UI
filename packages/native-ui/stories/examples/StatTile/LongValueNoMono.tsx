import { Box, HStack, StatTile } from '@polprog/native-ui';

export function StatTileLongValueNoMono() {
  return (
    <HStack gap="md">
      <Box p="md" bg="surface" radius="md">
        <StatTile label="LAST SOLVE" value="2 h ago" mono={false} />
      </Box>
      <Box p="md" bg="surface" radius="md">
        <StatTile label="STREAK" value="14 days" mono={false} tone="primary" />
      </Box>
    </HStack>
  );
}

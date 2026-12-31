import { Box, HStack, StatTile } from '@polprog/native-ui';

export function StatTileAlignment() {
  return (
    <HStack gap="md">
      <Box p="md" bg="surface" radius="md" style={{ flex: 1, maxWidth: 160 }}>
        <StatTile label="TOTAL SOLVES" value="127" caption="this month" align="left" />
      </Box>
      <Box p="md" bg="surface" radius="md" style={{ flex: 1, maxWidth: 160 }}>
        <StatTile label="TOTAL SOLVES" value="127" caption="this month" align="center" />
      </Box>
    </HStack>
  );
}

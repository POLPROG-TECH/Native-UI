import { Box, HStack, StatTile, Text, VStack } from '@polprog/native-ui';

const TILE = { flex: 1, minWidth: 96 };

export function StatTileResultGrid() {
  return (
    <Box p="xl" bg="surface" radius="xl" elevation="md" style={{ maxWidth: 420 }}>
      <VStack gap="lg">
        <Text variant="h2">Puzzle solved!</Text>
        <HStack gap="md" wrap>
          <Box p="md" bg="surfaceSecondary" radius="md" style={TILE}>
            <StatTile label="TIME" value="01:24" caption="best: 02:13" tone="success" />
          </Box>
          <Box p="md" bg="surfaceSecondary" radius="md" style={TILE}>
            <StatTile label="MOVES" value="82" tone="neutral" />
          </Box>
          <Box p="md" bg="surfaceSecondary" radius="md" style={TILE}>
            <StatTile label="SCORE" value="358" caption="+25 today" tone="primary" />
          </Box>
        </HStack>
      </VStack>
    </Box>
  );
}

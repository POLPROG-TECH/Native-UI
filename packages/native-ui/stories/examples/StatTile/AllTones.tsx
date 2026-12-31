import { Box, HStack, StatTile } from '@polprog/native-ui';

export function StatTileAllTones() {
  return (
    <HStack gap="md" wrap>
      {(['neutral', 'primary', 'success', 'warning', 'error'] as const).map((tone) => (
        <Box key={tone} p="md" bg="surface" radius="md" style={{ minWidth: 120 }}>
          <StatTile
            label={tone.toUpperCase()}
            value="358"
            caption={tone}
            tone={tone}
            style={{ flex: 0 }}
          />
        </Box>
      ))}
    </HStack>
  );
}

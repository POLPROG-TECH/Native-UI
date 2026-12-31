import { Box, HStack, StatTile, Text, VStack } from '@polprog/native-ui';

export function StatTileAllSizes() {
  return (
    <VStack gap="lg">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <VStack key={size} gap="sm">
          <Text variant="label" color="textSecondary">
            size="{size}"
          </Text>
          <HStack gap="md" wrap>
            <Box p="md" bg="surface" radius="md">
              <StatTile label="TIME" value="01:24" size={size} />
            </Box>
            <Box p="md" bg="surface" radius="md">
              <StatTile label="MOVES" value="82" size={size} />
            </Box>
            <Box p="md" bg="surface" radius="md">
              <StatTile label="SCORE" value="358" size={size} />
            </Box>
          </HStack>
        </VStack>
      ))}
    </VStack>
  );
}

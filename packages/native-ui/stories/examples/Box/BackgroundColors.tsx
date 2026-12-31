import { Box, Text } from '@polprog/native-ui';

export function BoxBackgroundColors() {
  return (
    <Box style={{ gap: 8 }}>
      {(
        [
          'surface',
          'surfaceSecondary',
          'primaryLight',
          'successLight',
          'errorLight',
          'warningLight',
        ] as const
      ).map((color) => (
        <Box key={color} p="md" bg={color} radius="sm">
          <Text variant="bodySmall">bg="{color}"</Text>
        </Box>
      ))}
    </Box>
  );
}

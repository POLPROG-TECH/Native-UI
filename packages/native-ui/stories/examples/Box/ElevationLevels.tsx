import { Box, Text } from '@polprog/native-ui';

export function BoxElevationLevels() {
  return (
    <Box style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 16 }}>
      {(['none', 'sm', 'md', 'lg', 'xl'] as const).map((level) => (
        <Box
          key={level}
          p="lg"
          bg="surface"
          radius="md"
          elevation={level}
          style={{ width: 120, alignItems: 'center' }}
        >
          <Text variant="label">{level}</Text>
        </Box>
      ))}
    </Box>
  );
}

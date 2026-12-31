import { Box, Text } from '@polprog/native-ui';

export function BoxSpacing() {
  return (
    <Box>
      {(['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'] as const).map((size) => (
        <Box key={size} p={size} bg="primaryLight" radius="sm" m="xs">
          <Text variant="bodySmall">p="{size}"</Text>
        </Box>
      ))}
    </Box>
  );
}

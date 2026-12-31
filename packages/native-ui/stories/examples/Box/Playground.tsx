import { Box, Text, type BoxProps } from '@polprog/native-ui';

export function BoxPlayground(props: Partial<BoxProps>) {
  return (
    <Box p="lg" bg="surface" radius="md" elevation="sm" {...props}>
      <Text variant="body">Box content with token-based spacing</Text>
    </Box>
  );
}

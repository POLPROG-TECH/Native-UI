import { Box, Text } from '@polprog/native-ui';

export function BoxComposition() {
  return (
    <Box p="lg" bg="surface" radius="lg" elevation="md" style={{ maxWidth: 360 }}>
      <Box py="sm">
        <Text variant="h2">Card Title</Text>
      </Box>
      <Box py="xs">
        <Text variant="body" color="textSecondary">
          Box is the building block for composed layouts. Combine padding, background, radius, and
          elevation tokens.
        </Text>
      </Box>
      <Box p="md" bg="primaryLight" radius="sm" m="xs" style={{ marginTop: 12 }}>
        <Text variant="label" color="primary">
          Nested Box with token props
        </Text>
      </Box>
    </Box>
  );
}

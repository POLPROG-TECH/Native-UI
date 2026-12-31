import { Box, Divider, Text, VStack } from '@polprog/native-ui';

export function DividerFullWidth() {
  return (
    <Box bg="surface" radius="md" p="md" style={{ maxWidth: 400 }}>
      <VStack gap="md">
        <Text variant="body">Item One</Text>
        <Divider />
        <Text variant="body">Item Two</Text>
        <Divider />
        <Text variant="body">Item Three</Text>
      </VStack>
    </Box>
  );
}

import { Box, Card, Heading, Text, useTheme, VStack } from '@polprog/native-ui';

export function CardNoPadding() {
  const theme = useTheme();

  return (
    <Card padded={false} style={{ maxWidth: 360, overflow: 'hidden' }}>
      <Box
        style={{
          height: 160,
          backgroundColor: theme.colors.primaryLight,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Text variant="label" color="primary">
          Image Area
        </Text>
      </Box>
      <VStack gap="sm" style={{ padding: 16 }}>
        <Heading level={3}>Media Card</Heading>
        <Text variant="bodySmall" color="textSecondary">
          Card with padded=false for edge-to-edge image at top.
        </Text>
      </VStack>
    </Card>
  );
}

import { Card, Heading, Text, VStack } from '@polprog/native-ui';

export function CardStatic() {
  return (
    <Card>
      <VStack gap="sm">
        <Heading level={2}>Static Card</Heading>
        <Text variant="body" color="textSecondary">
          This card has no onPress - it's a static container.
        </Text>
      </VStack>
    </Card>
  );
}

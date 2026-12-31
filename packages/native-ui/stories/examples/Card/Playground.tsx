import { Card, Heading, Text, VStack, type CardProps } from '@polprog/native-ui';

export function CardPlayground(props: Partial<CardProps>) {
  return (
    <Card padded {...props}>
      <VStack gap="sm">
        <Heading level={2}>Card Title</Heading>
        <Text variant="body" color="textSecondary">
          Card content goes here. Cards are surface containers with elevation.
        </Text>
      </VStack>
    </Card>
  );
}

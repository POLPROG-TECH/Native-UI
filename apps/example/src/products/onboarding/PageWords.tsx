import { Heading, Text, VStack } from '@polprog/native-ui';

export function PageWords({ title, text }: { title: string; text: string }) {
  return (
    <VStack gap="sm">
      <Heading level="displayMedium" align="center">
        {title}
      </Heading>
      <Text color="textSecondary" style={{ textAlign: 'center' }}>
        {text}
      </Text>
    </VStack>
  );
}

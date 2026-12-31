import { Text, VStack } from '@polprog/native-ui';

export function TextSemanticColors() {
  return (
    <VStack gap="sm">
      <Text color="textPrimary">textPrimary - Main content</Text>
      <Text color="textSecondary">textSecondary - Helper text</Text>
      <Text color="textTertiary">textTertiary - Muted/placeholder</Text>
      <Text color="primary">primary - Accent/link</Text>
      <Text color="success">success - Positive state</Text>
      <Text color="warning">warning - Caution state</Text>
      <Text color="error">error - Error/destructive</Text>
    </VStack>
  );
}

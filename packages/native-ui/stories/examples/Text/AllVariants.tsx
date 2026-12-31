import { Text, VStack } from '@polprog/native-ui';

export function TextAllVariants() {
  return (
    <VStack gap="md">
      <Text variant="displayLarge">displayLarge - Hero Text</Text>
      <Text variant="displayMedium">displayMedium - Splash</Text>
      <Text variant="h1">h1 - Page Title</Text>
      <Text variant="h2">h2 - Section Heading</Text>
      <Text variant="h3">h3 - Subsection</Text>
      <Text variant="bodyLarge">bodyLarge - Featured paragraph text</Text>
      <Text variant="body">body - Standard body text (default)</Text>
      <Text variant="bodySmall">bodySmall - Small content text</Text>
      <Text variant="label">label - Form labels, button text</Text>
      <Text variant="labelSmall">labelSmall - Small labels</Text>
      <Text variant="caption">caption - Helper text, timestamps</Text>
      <Text variant="mono">mono - €1,234,567.89</Text>
      <Text variant="monoLarge">monoLarge - €99,999</Text>
      <Text variant="monoSmall">monoSmall - €123.45</Text>
    </VStack>
  );
}

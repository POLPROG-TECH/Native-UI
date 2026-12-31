import { Heading, Text, VStack } from '@polprog/native-ui';

export function HeadingWithBodyText() {
  return (
    <VStack gap="xl" style={{ maxWidth: 480 }}>
      <VStack gap="sm">
        <Heading level={1}>Getting Started</Heading>
        <Text variant="body" color="textSecondary">
          Follow these steps to set up native-ui in your React Native project.
        </Text>
      </VStack>
      <VStack gap="sm">
        <Heading level={2}>Installation</Heading>
        <Text variant="body">Install the package and its peer dependencies using npm or yarn.</Text>
      </VStack>
      <VStack gap="xs">
        <Heading level={3}>Prerequisites</Heading>
        <Text variant="bodySmall" color="textSecondary">
          Make sure you have React Native 0.84 and React 19.2.3 or newer.
        </Text>
      </VStack>
    </VStack>
  );
}

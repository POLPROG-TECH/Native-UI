import { Platform } from 'react-native';
import { Badge, Card, Heading, HStack, Text, VStack } from '@polprog/native-ui';

export function PlatformAwareCurrentPlatform() {
  return (
    <VStack spacing="md">
      <Heading level={2}>Platform Detection</Heading>
      <Card>
        <VStack spacing="sm">
          <HStack spacing="sm" style={{ alignItems: 'center' }}>
            <Text variant="body" style={{ fontWeight: '600' }}>
              Platform.OS:
            </Text>
            <Badge label={Platform.OS} />
          </HStack>
          <Text variant="caption">
            Storybook runs via react-native-web, so Platform.OS reports "web". On a real device this
            would be "ios" or "android".
          </Text>
        </VStack>
      </Card>
    </VStack>
  );
}

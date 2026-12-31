import { View } from 'react-native';
import { HStack, Spinner, Text, VStack } from '@polprog/native-ui';

export function SpinnerSizes() {
  return (
    <HStack gap="3xl" justify="center">
      <VStack align="center" gap="sm">
        <View style={{ height: 80, justifyContent: 'center' }}>
          <Spinner size="small" />
        </View>
        <Text variant="caption" color="textTertiary">
          small
        </Text>
      </VStack>
      <VStack align="center" gap="sm">
        <View style={{ height: 80, justifyContent: 'center' }}>
          <Spinner size="large" />
        </View>
        <Text variant="caption" color="textTertiary">
          large
        </Text>
      </VStack>
    </HStack>
  );
}

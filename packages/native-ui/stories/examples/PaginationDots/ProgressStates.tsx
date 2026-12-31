import { View } from 'react-native';
import { HStack, PaginationDots, Text, VStack } from '@polprog/native-ui';

export function PaginationDotsProgressStates() {
  return (
    <VStack gap="md">
      {[0, 1, 2, 3, 4].map((current) => (
        <HStack key={current} gap="md" align="center">
          <View style={{ width: 80 }}>
            <Text variant="caption" color="textTertiary">
              current: {current}
            </Text>
          </View>
          <PaginationDots count={5} current={current} />
        </HStack>
      ))}
    </VStack>
  );
}

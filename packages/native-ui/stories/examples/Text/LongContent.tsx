import { View } from 'react-native';
import { Text, VStack } from '@polprog/native-ui';

export function TextLongContent() {
  return (
    <VStack gap="md" style={{ maxWidth: 300 }}>
      <View>
        <Text variant="label" color="textSecondary">
          Normal wrapping:
        </Text>
        <Text variant="body">
          This is a longer paragraph that demonstrates how text wraps within a constrained
          container. native-ui text respects container width and wraps naturally.
        </Text>
      </View>
      <View>
        <Text variant="label" color="textSecondary">
          Truncated (numberOfLines=1):
        </Text>
        <Text variant="body" numberOfLines={1}>
          This is a very long text that will be truncated with an ellipsis because it exceeds the
          container width.
        </Text>
      </View>
      <View>
        <Text variant="label" color="textSecondary">
          Two lines max:
        </Text>
        <Text variant="body" numberOfLines={2}>
          This text is limited to two lines maximum. Any overflow will be indicated by an ellipsis
          at the end of the second visible line. This is useful for list items and cards.
        </Text>
      </View>
    </VStack>
  );
}

import { Skeleton, Text, VStack } from '@polprog/native-ui';

export function SkeletonCardPresetExample() {
  return (
    <VStack gap="md" style={{ maxWidth: 400 }}>
      <Text variant="caption" color="textTertiary">
        Default (2 lines)
      </Text>
      <Skeleton.Card />
      <Text variant="caption" color="textTertiary">
        Dense (4 lines)
      </Text>
      <Skeleton.Card lines={4} />
      <Text variant="caption" color="textTertiary">
        With avatar (list item)
      </Text>
      <Skeleton.Card withAvatar lines={2} />
    </VStack>
  );
}

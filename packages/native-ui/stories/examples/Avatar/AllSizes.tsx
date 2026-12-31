import { Avatar, HStack, Text, VStack } from '@polprog/native-ui';

export function AvatarAllSizes() {
  return (
    <HStack gap="lg" align="center">
      {(['sm', 'md', 'lg', 'xl'] as const).map((size) => (
        <VStack key={size} gap="xs" align="center">
          <Avatar initials="JD" size={size} accessibilityLabel="John Doe" />
          <Text variant="caption" color="textTertiary">
            {size}
          </Text>
        </VStack>
      ))}
    </HStack>
  );
}

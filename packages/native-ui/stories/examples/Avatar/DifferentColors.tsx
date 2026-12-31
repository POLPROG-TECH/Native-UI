import { Avatar, HStack } from '@polprog/native-ui';

export function AvatarDifferentColors() {
  return (
    <HStack gap="md" wrap>
      {['#4F46E5', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#06B6D4'].map(
        (color) => (
          <Avatar key={color} initials="AB" color={color} size="lg" accessibilityLabel="User" />
        ),
      )}
    </HStack>
  );
}

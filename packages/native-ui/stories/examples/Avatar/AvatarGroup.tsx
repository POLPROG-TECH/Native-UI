import { Avatar, HStack, Text, VStack } from '@polprog/native-ui';

export function AvatarGroupExample() {
  return (
    <VStack gap="lg">
      <Text variant="label">Team Members</Text>
      <HStack gap="sm" align="center">
        <Avatar initials="JD" color="#4F46E5" size="md" accessibilityLabel="John Doe" />
        <Avatar initials="AK" color="#10B981" size="md" accessibilityLabel="Anna K" />
        <Avatar initials="MR" color="#F59E0B" size="md" accessibilityLabel="Mark R" />
        <Avatar initials="+3" color="#4B5563" size="md" accessibilityLabel="3 more members" />
      </HStack>
    </VStack>
  );
}

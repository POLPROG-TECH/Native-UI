import { Avatar, type AvatarProps } from '@polprog/native-ui';

export function AvatarPlayground(props: Partial<AvatarProps>) {
  return (
    <Avatar initials="JD" color="#4F46E5" size="md" accessibilityLabel="John Doe" {...props} />
  );
}

import { Badge, type BadgeProps } from '@polprog/native-ui';

export function BadgePlayground(props: Partial<BadgeProps>) {
  return <Badge count={5} variant="error" max={99} hideZero {...props} />;
}

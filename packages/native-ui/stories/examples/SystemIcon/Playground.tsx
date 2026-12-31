import { SystemIcon, type SystemIconProps } from '@polprog/native-ui';

export function SystemIconPlayground(props: Partial<SystemIconProps>) {
  return <SystemIcon name="check" size={24} {...props} />;
}

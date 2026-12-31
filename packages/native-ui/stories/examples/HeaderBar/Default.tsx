import { HeaderBar, type HeaderBarProps } from '@polprog/native-ui';

export function HeaderBarDefault(props: Partial<HeaderBarProps>) {
  return <HeaderBar title="Settings" {...props} />;
}

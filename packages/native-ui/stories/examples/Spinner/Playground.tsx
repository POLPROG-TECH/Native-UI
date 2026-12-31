import { Spinner, type SpinnerProps } from '@polprog/native-ui';

export function SpinnerPlayground(props: Partial<SpinnerProps>) {
  return <Spinner size="large" {...props} />;
}

import { ProgressBar, type ProgressBarProps } from '@polprog/native-ui';

export function ProgressBarPlayground(props: Partial<ProgressBarProps>) {
  return (
    <ProgressBar value={0.6} color="primary" height={8} accessibilityLabel="Upload" {...props} />
  );
}

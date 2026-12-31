import { FieldLabel, type FieldLabelProps } from '@polprog/native-ui';

export function FieldLabelDefault(props: Partial<FieldLabelProps>) {
  return <FieldLabel label="Email address" {...props} />;
}

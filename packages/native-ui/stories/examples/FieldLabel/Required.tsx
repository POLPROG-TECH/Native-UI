import { FieldLabel, type FieldLabelProps } from '@polprog/native-ui';

export function FieldLabelRequired(props: Partial<FieldLabelProps>) {
  return <FieldLabel label="Password" required {...props} />;
}

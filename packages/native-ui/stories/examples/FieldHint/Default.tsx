import { FieldHint, type FieldHintProps } from '@polprog/native-ui';

export function FieldHintDefault(props: Partial<FieldHintProps>) {
  return <FieldHint hint="At least 12 characters" {...props} />;
}

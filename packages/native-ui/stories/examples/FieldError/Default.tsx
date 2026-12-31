import { FieldError, type FieldErrorProps } from '@polprog/native-ui';

export function FieldErrorDefault(props: Partial<FieldErrorProps>) {
  return <FieldError error="This field is required." {...props} />;
}

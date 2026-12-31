import { TextArea, type TextAreaProps } from '@polprog/native-ui';

export function TextAreaPlayground(props: Partial<TextAreaProps>) {
  return (
    <TextArea
      label="Description"
      placeholder="Enter a detailed description..."
      lines={4}
      {...props}
    />
  );
}

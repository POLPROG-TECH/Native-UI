import { useState } from 'react';
import { Input, type InputProps } from '@polprog/native-ui';

export function InputPlayground({
  value: initialValue = '',
  onChangeText,
  ...props
}: Partial<InputProps>) {
  const [value, setValue] = useState(initialValue);

  const handleChangeText = (next: string) => {
    setValue(next);
    onChangeText?.(next);
  };

  return (
    <Input
      label="Email"
      placeholder="you@example.com"
      editable
      {...props}
      value={value}
      onChangeText={handleChangeText}
    />
  );
}

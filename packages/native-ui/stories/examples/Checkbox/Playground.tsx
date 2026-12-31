import { useState } from 'react';
import { Checkbox, type CheckboxProps } from '@polprog/native-ui';

export function CheckboxPlayground({
  checked: initialChecked = false,
  onChange,
  ...props
}: Partial<CheckboxProps>) {
  const [checked, setChecked] = useState(initialChecked);

  const handleChange = (next: boolean) => {
    setChecked(next);
    onChange?.(next);
  };

  return (
    <Checkbox
      label="I agree to terms"
      size="md"
      {...props}
      checked={checked}
      onChange={handleChange}
    />
  );
}

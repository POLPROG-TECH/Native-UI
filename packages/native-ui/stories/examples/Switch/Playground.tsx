import { useState } from 'react';
import { Switch, type SwitchProps } from '@polprog/native-ui';

export function SwitchPlayground({
  value: initialValue = false,
  onValueChange,
  ...props
}: Partial<SwitchProps>) {
  const [value, setValue] = useState(initialValue);

  const handleValueChange = (next: boolean) => {
    setValue(next);
    onValueChange?.(next);
  };

  return <Switch label="Dark Mode" {...props} value={value} onValueChange={handleValueChange} />;
}

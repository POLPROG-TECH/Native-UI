import { useState } from 'react';
import { ListSwitchItem, type ListSwitchItemProps } from '@polprog/native-ui';

export function ListSwitchItemPlayground({
  value: initialValue = false,
  onValueChange,
  ...props
}: Partial<ListSwitchItemProps>) {
  const [value, setValue] = useState(initialValue);

  const handleValueChange = (next: boolean) => {
    setValue(next);
    onValueChange?.(next);
  };

  return (
    <ListSwitchItem label="Dark Mode" {...props} value={value} onValueChange={handleValueChange} />
  );
}

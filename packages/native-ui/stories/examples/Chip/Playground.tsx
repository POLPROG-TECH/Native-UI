import { useState } from 'react';
import { Chip, type ChipProps } from '@polprog/native-ui';

export function ChipPlayground({
  selected: initialSelected = false,
  onPress,
  ...props
}: Partial<ChipProps>) {
  const [selected, setSelected] = useState(initialSelected);

  const handlePress = () => {
    setSelected((current) => !current);
    onPress?.();
  };

  return <Chip label="Category" size="md" {...props} selected={selected} onPress={handlePress} />;
}

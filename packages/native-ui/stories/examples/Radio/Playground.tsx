import { useState } from 'react';
import { Radio, type RadioProps } from '@polprog/native-ui';

export function RadioPlayground({
  selected: initialSelected = false,
  onPress,
  ...props
}: Partial<RadioProps>) {
  const [selected, setSelected] = useState(initialSelected);

  const handlePress = () => {
    setSelected(true);
    onPress?.();
  };

  return <Radio label="Option A" {...props} selected={selected} onPress={handlePress} />;
}

import { useState } from 'react';
import { Chip, ChipGroup } from '@polprog/native-ui';

export function ChipStates() {
  const [first, setFirst] = useState(false);
  const [second, setSecond] = useState(true);

  return (
    <ChipGroup>
      <Chip label="Default" selected={first} onPress={() => setFirst((current) => !current)} />
      <Chip label="Selected" selected={second} onPress={() => setSecond((current) => !current)} />
      <Chip label="Disabled" disabled />
      <Chip label="Selected + Disabled" selected disabled />
    </ChipGroup>
  );
}

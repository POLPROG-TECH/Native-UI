import { useState } from 'react';
import { Checkbox, VStack } from '@polprog/native-ui';

export function CheckboxDisabled() {
  const [disabledUnchecked, setDisabledUnchecked] = useState(false);
  const [disabledChecked, setDisabledChecked] = useState(true);

  return (
    <VStack gap="md">
      <Checkbox
        checked={disabledUnchecked}
        onChange={setDisabledUnchecked}
        label="Disabled unchecked"
        disabled
      />
      <Checkbox
        checked={disabledChecked}
        onChange={setDisabledChecked}
        label="Disabled checked"
        disabled
      />
    </VStack>
  );
}

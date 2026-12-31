import { useState } from 'react';
import { Switch, VStack } from '@polprog/native-ui';

export function SwitchStates() {
  const [off, setOff] = useState(false);
  const [on, setOn] = useState(true);
  const [disabledOff, setDisabledOff] = useState(false);
  const [disabledOn, setDisabledOn] = useState(true);

  return (
    <VStack gap="md" style={{ maxWidth: 360 }}>
      <Switch value={off} onValueChange={setOff} label="Off" />
      <Switch value={on} onValueChange={setOn} label="On" />
      <Switch value={disabledOff} onValueChange={setDisabledOff} label="Disabled (off)" disabled />
      <Switch value={disabledOn} onValueChange={setDisabledOn} label="Disabled (on)" disabled />
    </VStack>
  );
}

import { useState } from 'react';
import { Field, PinInput } from '@polprog/native-ui';

const EXPECTED_CODE = '123456';

export function FieldCodeWithHint() {
  const [code, setCode] = useState('');
  const [error, setError] = useState<string>();

  const change = (next: string) => {
    setCode(next);
    setError(undefined);
  };

  const verify = (entered: string) =>
    setError(entered === EXPECTED_CODE ? undefined : 'This code is not correct');

  return (
    <Field label="Code" hint={`Try 111111, then ${EXPECTED_CODE}`} error={error} required>
      {(controlProps) => (
        <PinInput
          {...controlProps}
          value={code}
          onChangeText={change}
          onComplete={verify}
          invalid={error !== undefined}
        />
      )}
    </Field>
  );
}

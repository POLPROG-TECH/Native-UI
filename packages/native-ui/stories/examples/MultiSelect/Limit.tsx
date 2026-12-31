import { useState } from 'react';
import { MULTI_SELECT_COMMIT, MultiSelect } from '@polprog/native-ui';

const DAYS = [
  { value: 'mon', label: 'Monday' },
  { value: 'tue', label: 'Tuesday' },
  { value: 'wed', label: 'Wednesday' },
  { value: 'thu', label: 'Thursday' },
  { value: 'fri', label: 'Friday', disabled: true },
] as const;

type Day = (typeof DAYS)[number]['value'];

export function MultiSelectLimit() {
  const [days, setDays] = useState<Day[]>(['mon']);

  return (
    <MultiSelect
      label="Office days"
      options={DAYS}
      value={days}
      onChange={setDays}
      commitOn={MULTI_SELECT_COMMIT.change}
      confirmLabel="Done"
      maxSelected={2}
      containerStyle={{ maxWidth: 360 }}
    />
  );
}

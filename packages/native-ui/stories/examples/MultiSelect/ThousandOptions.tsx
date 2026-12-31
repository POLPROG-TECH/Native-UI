import { useState } from 'react';
import { MultiSelect } from '@polprog/native-ui';

const FIRST_NAMES = ['Łucja', 'Michał', 'Zofia', 'Jan', 'Ewa'];
const LAST_NAMES = ['Żak', 'Nowak', 'Wójcik', 'Ślusarczyk'];
const PEOPLE = Array.from({ length: 1000 }, (_, index) => ({
  value: `person-${index}`,
  label: `${FIRST_NAMES[index % FIRST_NAMES.length]} ${LAST_NAMES[index % LAST_NAMES.length]}, team ${Math.floor(index / 20) + 1}`,
}));

export function MultiSelectThousandOptions() {
  const [people, setPeople] = useState<string[]>(['person-700']);

  return (
    <MultiSelect
      label="People"
      hint="The list opens at the first chosen person"
      options={PEOPLE}
      value={people}
      onChange={setPeople}
      searchable
      containerStyle={{ maxWidth: 360 }}
    />
  );
}

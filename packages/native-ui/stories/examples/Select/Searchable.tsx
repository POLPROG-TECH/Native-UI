import { useState } from 'react';
import { Select } from '@polprog/native-ui';

const CITIES = [
  'Białystok',
  'Gdańsk',
  'Gorzów Wielkopolski',
  'Katowice',
  'Kraków',
  'Łódź',
  'Poznań',
  'Rzeszów',
  'Toruń',
  'Wrocław',
].map((name) => ({ value: name, label: name }));

export function SelectSearchable() {
  const [city, setCity] = useState<string | null>(null);

  return (
    <Select
      label="City"
      hint="Search works without diacritics: try lodz"
      options={CITIES}
      value={city}
      onChange={setCity}
      searchable
      containerStyle={{ maxWidth: 360 }}
    />
  );
}

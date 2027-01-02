import { useState } from 'react';
import { Button, Menu } from '@polprog/native-ui';

const COUNTRIES = [
  'Austria',
  'Belgium',
  'Bulgaria',
  'Croatia',
  'Cyprus',
  'Czechia',
  'Denmark',
  'Estonia',
  'Finland',
  'France',
  'Germany',
  'Greece',
  'Hungary',
  'Ireland',
  'Italy',
  'Latvia',
  'Lithuania',
  'Luxembourg',
  'Malta',
  'Netherlands',
  'Poland',
  'Portugal',
];

export function MenuLongMenu() {
  const [country, setCountry] = useState('Poland');

  return (
    <Menu
      trigger={(trigger) => <Button title={country} variant="secondary" {...trigger} />}
      accessibilityLabel="Country"
      items={COUNTRIES.map((label) => ({
        id: label,
        label,
        selected: label === country,
        onPress: () => setCountry(label),
      }))}
      testID="country-menu"
    />
  );
}

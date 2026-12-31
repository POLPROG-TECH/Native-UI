import { useState } from 'react';
import { Select, VStack, type SelectOption } from '@polprog/native-ui';

const currencyOptions: SelectOption<string>[] = [
  { label: 'PLN (Polish Złoty)', value: 'PLN' },
  { label: 'EUR (Euro)', value: 'EUR' },
  { label: 'USD (US Dollar)', value: 'USD' },
  { label: 'GBP (British Pound)', value: 'GBP' },
];

export function SelectWithoutIcons() {
  const [value, setValue] = useState<string | null>(null);

  return (
    <VStack gap="md" style={{ maxWidth: 360 }}>
      <Select label="Currency" options={currencyOptions} value={value} onChange={setValue} />
    </VStack>
  );
}

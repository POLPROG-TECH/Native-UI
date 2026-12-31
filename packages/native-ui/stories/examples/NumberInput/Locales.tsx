import { useState } from 'react';
import { NumberInput, type NumberInputValue, VStack } from '@polprog/native-ui';

const LOCALES = [
  { locale: 'pl-PL', name: 'Polish' },
  { locale: 'de-DE', name: 'German' },
  { locale: 'en-US', name: 'American' },
  { locale: 'de-CH', name: 'Swiss' },
] as const;

export function NumberInputLocales() {
  const [amount, setAmount] = useState<NumberInputValue>('1234567.5');

  return (
    <VStack gap="xs" style={{ maxWidth: 360 }}>
      {LOCALES.map(({ locale, name }) => (
        <NumberInput
          key={locale}
          label={name}
          locale={locale}
          minFractionDigits={2}
          maxFractionDigits={2}
          value={amount}
          onChange={setAmount}
        />
      ))}
    </VStack>
  );
}

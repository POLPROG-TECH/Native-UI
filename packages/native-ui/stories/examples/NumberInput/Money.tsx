import { useState } from 'react';
import {
  decimalToMinorUnits,
  formatDecimal,
  INVALID_NUMBER,
  minorUnitsToDecimal,
  NumberInput,
  type NumberInputValue,
  Text,
  VStack,
} from '@polprog/native-ui';

const CURRENCIES = [
  { code: 'JPY', fractionDigits: 0 },
  { code: 'EUR', fractionDigits: 2 },
  { code: 'KWD', fractionDigits: 3 },
] as const;

type Currency = (typeof CURRENCIES)[number];

function MoneyField({ code, fractionDigits }: Currency) {
  const [amount, setAmount] = useState<NumberInputValue>('1500');
  const units =
    amount === null || amount === INVALID_NUMBER
      ? null
      : decimalToMinorUnits(amount, fractionDigits);

  return (
    <VStack gap="xs">
      <NumberInput
        label={code}
        min="0"
        max="1000000"
        minFractionDigits={fractionDigits}
        maxFractionDigits={fractionDigits}
        value={amount}
        onChange={setAmount}
      />
      {units !== null && (
        <Text variant="caption" color="textSecondary">
          Stored as {units}, shown as{' '}
          {formatDecimal(minorUnitsToDecimal(units, fractionDigits), {
            locale: 'en-US',
            minFractionDigits: fractionDigits,
          })}{' '}
          {code}
        </Text>
      )}
    </VStack>
  );
}

export function NumberInputMoney() {
  return (
    <VStack gap="lg" style={{ maxWidth: 360 }}>
      {CURRENCIES.map((currency) => (
        <MoneyField key={currency.code} {...currency} />
      ))}
    </VStack>
  );
}

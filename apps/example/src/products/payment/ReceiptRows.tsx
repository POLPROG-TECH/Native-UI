import { Divider, HStack, Text, VStack } from '@polprog/native-ui';
import { Fragment } from 'react';

export interface ReceiptRow {
  label: string;
  value: string;
}

export function ReceiptRows({ rows }: { rows: ReadonlyArray<ReceiptRow> }) {
  return (
    <VStack gap="md">
      {rows.map(({ label, value }, index) => (
        <Fragment key={label}>
          {index > 0 && <Divider />}
          <HStack justify="space-between" gap="md">
            <Text color="textSecondary">{label}</Text>
            <Text variant="label">{value}</Text>
          </HStack>
        </Fragment>
      ))}
    </VStack>
  );
}

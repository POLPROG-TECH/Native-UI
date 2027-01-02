import { useState } from 'react';
import {
  Box,
  ListItem,
  ReorderableList,
  Text,
  VStack,
  type ReorderableListProps,
} from '@polprog/native-ui';

const ACCOUNTS = [
  { id: 'daily', name: 'Daily account', balance: '2 480.15' },
  { id: 'savings', name: 'Savings', balance: '12 400.00' },
  { id: 'travel', name: 'Travel', balance: '860.40' },
  { id: 'joint', name: 'Joint account', balance: '1 125.00' },
];

type Account = (typeof ACCOUNTS)[number];

export function ReorderableListPlayground({
  disabled,
}: Pick<ReorderableListProps<Account>, 'disabled'>) {
  const [accounts, setAccounts] = useState(ACCOUNTS);

  return (
    <Box style={{ maxWidth: 400 }}>
      <VStack gap="md">
        <ReorderableList
          data={accounts}
          keyExtractor={({ id }) => id}
          itemLabel={({ name }) => name}
          renderItem={({ name, balance }, { handle }) => (
            <ListItem title={name} subtitle={balance} trailing={handle} omitSpacing />
          )}
          onReorder={setAccounts}
          disabled={disabled}
        />
        <Text color="textSecondary">
          First on the home screen: {accounts.map(({ name }) => name).slice(0, 1)}
        </Text>
      </VStack>
    </Box>
  );
}

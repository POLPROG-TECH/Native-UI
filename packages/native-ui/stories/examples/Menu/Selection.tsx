import { useState } from 'react';
import { Button, Menu } from '@polprog/native-ui';

const ORDERS = ['Newest first', 'Oldest first', 'Amount', 'Client name'];

export function MenuSelection() {
  const [order, setOrder] = useState('Newest first');
  const [isGrouped, setGrouped] = useState(true);

  return (
    <Menu
      title="Sort invoices"
      trigger={(trigger) => <Button title={order} variant="secondary" {...trigger} />}
      items={[
        ...ORDERS.map((label) => ({
          id: label,
          label,
          selected: label === order,
          onPress: () => setOrder(label),
        })),
        {
          id: 'view',
          title: 'View',
          items: [
            {
              id: 'grouped',
              label: 'Group by month',
              selected: isGrouped,
              onPress: () => setGrouped(!isGrouped),
            },
          ],
        },
      ]}
      testID="sort-menu"
    />
  );
}

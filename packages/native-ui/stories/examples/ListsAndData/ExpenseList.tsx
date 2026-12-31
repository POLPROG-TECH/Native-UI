import { useState } from 'react';
import { ListItem, Text, VStack } from '@polprog/native-ui';

export function ListsAndDataExpenseList() {
  const [lastAction, setLastAction] = useState('');

  return (
    <VStack gap="sm" style={{ maxWidth: 420 }}>
      {[
        { title: 'Coffee', icon: '☕', amount: '€4.50', time: '2h ago' },
        { title: 'Groceries', icon: '🛒', amount: '€67.30', time: '5h ago' },
        { title: 'Train Ticket', icon: '🚆', amount: '€12.00', time: 'Yesterday' },
        { title: 'Rent', icon: '🏠', amount: '€1,200.00', time: '2 days ago' },
        { title: 'Netflix', icon: '🎬', amount: '€15.99', time: '3 days ago' },
      ].map(({ title, icon, amount, time }, index, expenses) => (
        <ListItem
          key={title}
          title={title}
          subtitle={time}
          value={amount}
          icon={
            <Text variant="body" style={{ fontSize: 24, width: 36, textAlign: 'center' }}>
              {icon}
            </Text>
          }
          onPress={() => setLastAction(title)}
          hideDivider={index === expenses.length - 1}
        />
      ))}
      {lastAction !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Pressed: {lastAction}
        </Text>
      )}
    </VStack>
  );
}

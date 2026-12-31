import { useState } from 'react';
import { Badge, Box, ListItem, Radio, Switch, Text } from '@polprog/native-ui';

const PLANS = [
  { value: 'monthly', label: 'Monthly billing' },
  { value: 'annual', label: 'Annual billing' },
] as const;

type Plan = (typeof PLANS)[number]['value'];

export function ListItemWithTrailing() {
  const [darkMode, setDarkMode] = useState(true);
  const [plan, setPlan] = useState<Plan>('monthly');
  const [lastAction, setLastAction] = useState('');

  return (
    <Box bg="surface" radius="lg" style={{ maxWidth: 400, overflow: 'hidden' }}>
      <ListItem
        title="Notifications"
        trailing={<Badge count={5} />}
        onPress={() => setLastAction('Notifications')}
      />
      <ListItem
        title="Dark Mode"
        trailing={
          <Switch value={darkMode} onValueChange={setDarkMode} accessibilityLabel="Dark Mode" />
        }
      />
      {PLANS.map(({ value, label }) => (
        <ListItem
          key={value}
          title={label}
          trailing={
            <Radio
              selected={plan === value}
              onPress={() => setPlan(value)}
              accessibilityLabel={label}
            />
          }
        />
      ))}
      {lastAction !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Pressed: {lastAction}
        </Text>
      )}
    </Box>
  );
}

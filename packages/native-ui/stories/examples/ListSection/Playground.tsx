import { useState } from 'react';
import { ListItem, ListSection, Text, type ListSectionProps } from '@polprog/native-ui';

export function ListSectionPlayground(props: Partial<ListSectionProps>) {
  const [lastAction, setLastAction] = useState('');

  return (
    <>
      <ListSection title="General" {...props} style={{ maxWidth: 400 }}>
        <ListItem title="Language" value="English" onPress={() => setLastAction('Language')} />
        <ListItem title="Currency" value="EUR" onPress={() => setLastAction('Currency')} />
        <ListItem
          title="Region"
          value="Europe"
          onPress={() => setLastAction('Region')}
          hideDivider
        />
      </ListSection>
      {lastAction !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Pressed: {lastAction}
        </Text>
      )}
    </>
  );
}

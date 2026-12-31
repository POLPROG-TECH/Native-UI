import { useState } from 'react';
import { ListItem, ListSection, Text } from '@polprog/native-ui';

export function ListSectionWithFooter() {
  const [lastAction, setLastAction] = useState('');

  return (
    <>
      <ListSection
        title="Data"
        footer="Exported data will be saved as CSV to your device."
        style={{ maxWidth: 400 }}
      >
        <ListItem title="Export Data" onPress={() => setLastAction('Export Data')} />
        <ListItem title="Import Data" onPress={() => setLastAction('Import Data')} hideDivider />
      </ListSection>
      {lastAction !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Pressed: {lastAction}
        </Text>
      )}
    </>
  );
}

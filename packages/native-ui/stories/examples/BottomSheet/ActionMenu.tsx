import { useState } from 'react';
import { BottomSheet, Button, Divider, ListItem, Text, VStack } from '@polprog/native-ui';

export function BottomSheetActionMenu() {
  const [visible, setVisible] = useState(false);
  const [lastAction, setLastAction] = useState('');

  const choose = (action: string) => {
    setLastAction(action);
    setVisible(false);
  };

  return (
    <>
      <Button title="Open Bottom Sheet" onPress={() => setVisible(true)} />
      {lastAction !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Selected: {lastAction}
        </Text>
      )}
      <BottomSheet visible={visible} onClose={() => setVisible(false)}>
        <VStack style={{ padding: 16 }}>
          <Text variant="h3" style={{ marginBottom: 8 }}>
            Actions
          </Text>
          <ListItem
            title="Edit"
            icon={<Text variant="body">✏️</Text>}
            onPress={() => choose('Edit')}
          />
          <ListItem
            title="Duplicate"
            icon={<Text variant="body">📋</Text>}
            onPress={() => choose('Duplicate')}
          />
          <ListItem
            title="Share"
            icon={<Text variant="body">📤</Text>}
            onPress={() => choose('Share')}
          />
          <Divider />
          <ListItem
            title="Delete"
            icon={<Text variant="body">🗑️</Text>}
            destructive
            onPress={() => choose('Delete')}
            hideDivider
          />
        </VStack>
      </BottomSheet>
    </>
  );
}

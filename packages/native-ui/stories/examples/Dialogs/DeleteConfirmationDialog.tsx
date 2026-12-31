import { useState } from 'react';
import { View } from 'react-native';
import { Box, Button, HStack, Modal, Text, VStack } from '@polprog/native-ui';

export function DialogsDeleteConfirmationDialog() {
  const [visible, setVisible] = useState(false);
  const [result, setResult] = useState('');

  const close = (nextResult: string) => {
    setResult(nextResult);
    setVisible(false);
  };

  return (
    <View>
      <Button title="Delete Entry" variant="danger" onPress={() => setVisible(true)} />
      {result !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          {result}
        </Text>
      )}
      <Modal visible={visible} onClose={() => setVisible(false)} title="Delete Entry?">
        <VStack gap="md">
          <Text variant="body" color="textSecondary">
            This action cannot be undone. The entry and all associated data will be permanently
            deleted.
          </Text>
          <HStack gap="md">
            <Box style={{ flex: 1 }}>
              <Button
                title="Cancel"
                variant="outline"
                onPress={() => close('Deletion cancelled.')}
              />
            </Box>
            <Box style={{ flex: 1 }}>
              <Button title="Delete" variant="danger" onPress={() => close('Entry deleted.')} />
            </Box>
          </HStack>
        </VStack>
      </Modal>
    </View>
  );
}

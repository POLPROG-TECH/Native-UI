import { useState } from 'react';
import { Button, HStack, Modal, Text } from '@polprog/native-ui';

export function ModalConfirmationDialog() {
  const [visible, setVisible] = useState(false);
  const [result, setResult] = useState('');

  const close = (nextResult: string) => {
    setResult(nextResult);
    setVisible(false);
  };

  return (
    <>
      <Button title="Delete Item" variant="danger" onPress={() => setVisible(true)} />
      {result !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          {result}
        </Text>
      )}
      <Modal
        visible={visible}
        onClose={() => setVisible(false)}
        title="Delete Entry?"
        footer={
          <HStack gap="sm" justify="flex-end">
            <Button title="Cancel" variant="ghost" onPress={() => close('Deletion cancelled.')} />
            <Button title="Delete" variant="danger" onPress={() => close('Entry deleted.')} />
          </HStack>
        }
      >
        <Text variant="body" color="textSecondary">
          This action cannot be undone. The entry and all associated data will be permanently
          removed.
        </Text>
      </Modal>
    </>
  );
}

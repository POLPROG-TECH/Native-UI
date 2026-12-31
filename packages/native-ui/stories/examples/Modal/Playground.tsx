import { useState } from 'react';
import { Button, Modal, Text } from '@polprog/native-ui';

export function ModalPlayground() {
  const [visible, setVisible] = useState(false);

  return (
    <>
      <Button title="Open Modal" onPress={() => setVisible(true)} />
      <Modal
        visible={visible}
        onClose={() => setVisible(false)}
        title="Dialog Title"
        footer={<Button title="Close" onPress={() => setVisible(false)} />}
      >
        <Text variant="body" color="textSecondary">
          This is the modal content. Tap the backdrop or press the button to close.
        </Text>
      </Modal>
    </>
  );
}

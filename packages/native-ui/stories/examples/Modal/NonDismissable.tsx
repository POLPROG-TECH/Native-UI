import { useState } from 'react';
import { Button, Modal, Text } from '@polprog/native-ui';

export function ModalNonDismissable() {
  const [visible, setVisible] = useState(false);
  const [triedToLeave, setTriedToLeave] = useState(false);

  const open = () => {
    setTriedToLeave(false);
    setVisible(true);
  };

  return (
    <>
      <Button title="Open Modal" onPress={open} />
      <Modal
        visible={visible}
        /* Back on Android and Escape on web still ask to close: here they only explain. */
        onClose={() => setTriedToLeave(true)}
        title="Required Action"
        footer={<Button title="I understand" onPress={() => setVisible(false)} />}
        dismissable={false}
      >
        <Text variant="body" color="textSecondary">
          Tapping the backdrop does not close this dialog. Use the button below.
        </Text>
        {triedToLeave && (
          <Text variant="caption" color="warning" accessibilityLiveRegion="polite">
            This step cannot be skipped.
          </Text>
        )}
      </Modal>
    </>
  );
}

import { useState } from 'react';
import { Button, Modal, Text } from '@polprog/native-ui';

export function LongTextsDialogActions() {
  const [visible, setVisible] = useState(false);
  const close = () => setVisible(false);

  return (
    <>
      <Button title="Close the report" onPress={() => setVisible(true)} />
      <Modal
        visible={visible}
        title="Leave without saving?"
        onClose={close}
        testID="leave-dialog"
        footer={
          <>
            <Button title="Keep editing" variant="ghost" onPress={close} />
            <Button title="Discard the changes" variant="danger" onPress={close} />
          </>
        }
      >
        <Text>The report has changes that are not saved yet.</Text>
      </Modal>
    </>
  );
}

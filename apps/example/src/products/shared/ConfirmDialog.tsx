import { Button, HStack, Modal, Text } from '@polprog/native-ui';

export interface ConfirmDialogProps {
  visible: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  cancelLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
  testID?: string;
}

export function ConfirmDialog(props: ConfirmDialogProps) {
  return (
    <Modal
      visible={props.visible}
      onClose={props.onCancel}
      title={props.title}
      testID={props.testID}
      footer={
        <HStack gap="sm" justify="flex-end">
          <Button title={props.cancelLabel} variant="ghost" onPress={props.onCancel} />
          <Button title={props.confirmLabel} variant="danger" onPress={props.onConfirm} />
        </HStack>
      }
    >
      <Text>{props.message}</Text>
    </Modal>
  );
}

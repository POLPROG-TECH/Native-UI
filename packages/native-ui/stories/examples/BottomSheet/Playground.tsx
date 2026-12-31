import { useState } from 'react';
import { BottomSheet, Button, Text, VStack, type BottomSheetProps } from '@polprog/native-ui';

export function BottomSheetPlayground({
  dismissable = true,
  ...props
}: Omit<Partial<BottomSheetProps>, 'visible' | 'onClose' | 'children'>) {
  const [visible, setVisible] = useState(false);
  const close = () => setVisible(false);

  return (
    <>
      <Button title="Open Bottom Sheet" onPress={() => setVisible(true)} />
      <BottomSheet {...props} visible={visible} onClose={close} dismissable={dismissable}>
        <VStack gap="md" style={{ padding: 16 }}>
          <Text variant="h2">Sheet Content</Text>
          <Text variant="body" color="textSecondary">
            {dismissable
              ? 'This content slides up from the bottom. Tap the backdrop to dismiss.'
              : 'This content slides up from the bottom. The backdrop is locked, so use the button.'}
          </Text>
          <Button title="Close" variant="secondary" onPress={close} />
        </VStack>
      </BottomSheet>
    </>
  );
}

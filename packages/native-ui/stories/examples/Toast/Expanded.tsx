import type { ReactNode } from 'react';
import { View } from 'react-native';
import { Button, Toast, useToast, VStack } from '@polprog/native-ui';

/** Bounded area for the demo. In an app, render `<Toast />` once near the root. */
function ToastStage({ children }: { children: ReactNode }) {
  return (
    <View
      style={{
        position: 'relative',
        minHeight: 420,
        padding: 16,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: 'rgba(127,127,127,0.2)',
        overflow: 'hidden',
      }}
    >
      {children}
      <Toast offset={16} expanded maxVisible={4} />
    </View>
  );
}

export function ToastExpanded() {
  const { success, warning, error } = useToast();

  return (
    <ToastStage>
      <VStack gap="sm">
        <Button
          title="Payment received"
          variant="outline"
          onPress={() => success('Payment received')}
        />
        <Button
          title="Longer message"
          variant="outline"
          onPress={() =>
            warning(
              'The connection is slow. Your changes are kept on this device until it is back.',
            )
          }
        />
        <Button title="Upload failed" variant="outline" onPress={() => error('Upload failed')} />
      </VStack>
    </ToastStage>
  );
}

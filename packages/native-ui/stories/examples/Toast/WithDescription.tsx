import type { ReactNode } from 'react';
import { View } from 'react-native';
import { Button, Toast, useToast, VStack } from '@polprog/native-ui';

/** Bounded area for the demo. In an app, render `<Toast />` once near the root. */
function ToastStage({ children }: { children: ReactNode }) {
  return (
    <View
      style={{
        position: 'relative',
        minHeight: 300,
        padding: 16,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: 'rgba(127,127,127,0.2)',
        overflow: 'hidden',
      }}
    >
      {children}
      <Toast offset={16} defaultDuration={8000} />
    </View>
  );
}

export function ToastWithDescription() {
  const { success, error } = useToast();

  return (
    <ToastStage>
      <VStack gap="sm">
        <Button
          title="Report sent"
          onPress={() =>
            success('Report sent', { description: 'Four people will get it by e-mail.' })
          }
        />
        <Button
          title="Payment declined"
          variant="outline"
          onPress={() =>
            error('Payment declined', {
              description: 'Your bank did not accept the card.',
              actionLabel: 'Try again',
              onAction: () => success('Payment accepted'),
            })
          }
        />
      </VStack>
    </ToastStage>
  );
}

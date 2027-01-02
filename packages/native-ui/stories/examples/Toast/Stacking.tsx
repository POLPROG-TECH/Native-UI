import type { ReactNode } from 'react';
import { View } from 'react-native';
import { Button, Text, Toast, useToast, VStack } from '@polprog/native-ui';

const MESSAGES = [
  'Invoice sent to the client',
  'New comment from Ana',
  'Backup finished',
  'Two people joined the project',
];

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
      <Toast offset={16} defaultDuration={8000} />
    </View>
  );
}

export function ToastStacking() {
  const { info, success, hide } = useToast();

  return (
    <ToastStage>
      <VStack gap="sm">
        <Text variant="bodySmall" color="textSecondary">
          Point at the stack, tap it or move the focus into it to open it. Swipe a toast towards the
          edge to dismiss it.
        </Text>
        <Button
          title="Show several toasts"
          onPress={() =>
            MESSAGES.forEach((message, index) => (index % 2 === 0 ? success : info)(message))
          }
        />
        <Button title="Show one more" variant="outline" onPress={() => info('One more message')} />
        <Button title="Dismiss all" variant="ghost" onPress={hide} />
      </VStack>
    </ToastStage>
  );
}

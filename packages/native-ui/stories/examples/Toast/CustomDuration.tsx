import type { ReactNode } from 'react';
import { View } from 'react-native';
import { Button, Toast, useToast, VStack } from '@polprog/native-ui';

const TOASTS = [
  { message: 'Quick toast (1s)', duration: 1000 },
  { message: 'Normal toast (3s)', duration: 3000 },
  { message: 'Long toast (6s)', duration: 6000 },
];

/** Bounded area for the demo. In an app, render `<Toast />` once near the root. */
function ToastStage({ children }: { children: ReactNode }) {
  return (
    <View
      style={{
        position: 'relative',
        minHeight: 320,
        padding: 16,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: 'rgba(127,127,127,0.2)',
        overflow: 'hidden',
      }}
    >
      {children}
      <Toast offset={16} />
    </View>
  );
}

export function ToastCustomDuration() {
  const { show } = useToast();

  return (
    <ToastStage>
      <VStack gap="sm">
        {TOASTS.map(({ message, duration }) => (
          <Button
            key={message}
            title={`Show: "${message}"`}
            variant="outline"
            onPress={() => show({ message, duration })}
          />
        ))}
      </VStack>
    </ToastStage>
  );
}

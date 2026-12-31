import type { ReactNode } from 'react';
import { View } from 'react-native';
import { Button, Toast, useToast, VStack } from '@polprog/native-ui';

const TOASTS = [
  { label: 'Top toast', position: 'top' },
  { label: 'Bottom toast', position: 'bottom' },
] as const;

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

export function ToastPositions() {
  const { show } = useToast();

  return (
    <ToastStage>
      <VStack gap="sm">
        {TOASTS.map(({ label, position }) => (
          <Button
            key={label}
            title={label}
            variant="outline"
            onPress={() => show({ message: 'Saved to the cloud', variant: 'success', position })}
          />
        ))}
      </VStack>
    </ToastStage>
  );
}

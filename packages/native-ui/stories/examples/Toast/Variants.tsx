import type { ReactNode } from 'react';
import { View } from 'react-native';
import { Button, Toast, useToast, VStack } from '@polprog/native-ui';

const TOASTS = [
  { label: 'Default', variant: 'default', message: 'Entry saved' },
  { label: 'Success', variant: 'success', message: 'Entry saved successfully' },
  { label: 'Warning', variant: 'warning', message: 'Offline - changes queued' },
  { label: 'Error', variant: 'error', message: "Couldn't sync. Check your connection." },
  { label: 'Info', variant: 'info', message: 'New version available' },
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

export function ToastVariants() {
  const { show } = useToast();

  return (
    <ToastStage>
      <VStack gap="sm">
        {TOASTS.map(({ label, ...toast }) => (
          <Button key={label} title={label} variant="outline" onPress={() => show(toast)} />
        ))}
      </VStack>
    </ToastStage>
  );
}

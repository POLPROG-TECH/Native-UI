import type { ReactNode } from 'react';
import { View } from 'react-native';
import { Button, Text, Toast, useToast, VStack } from '@polprog/native-ui';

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

export function ToastCustomIcon() {
  const { show } = useToast();

  return (
    <ToastStage>
      <VStack gap="sm">
        <Button
          title="Emoji icon"
          variant="outline"
          onPress={() =>
            show({
              message: 'Goal unlocked!',
              variant: 'success',
              icon: <Text style={{ fontSize: 18 }}>🏆</Text>,
            })
          }
        />
        <Button
          title="Explicit null - suppress default glyph"
          variant="outline"
          onPress={() => show({ message: 'Quiet info toast', variant: 'info', icon: null })}
        />
      </VStack>
    </ToastStage>
  );
}

import { useState, type ReactNode } from 'react';
import { View } from 'react-native';
import { Button, Text, Toast, useToast } from '@polprog/native-ui';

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

export function ToastWithAction() {
  const { show } = useToast();
  const [lastAction, setLastAction] = useState('');

  return (
    <ToastStage>
      <Button
        title='Show: "Entry deleted"'
        variant="outline"
        onPress={() =>
          show({
            message: 'Entry deleted',
            actionLabel: 'Undo',
            onAction: () => setLastAction('Undo'),
          })
        }
      />
      {lastAction !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Pressed: {lastAction}
        </Text>
      )}
    </ToastStage>
  );
}

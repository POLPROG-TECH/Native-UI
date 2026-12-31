import { useState, type ReactNode } from 'react';
import { View } from 'react-native';
import { Button, Text, Toast, useToast, VStack } from '@polprog/native-ui';

const TOASTS: { message: string; actionLabel?: string }[] = [
  { message: 'Changes saved' },
  { message: 'Item deleted', actionLabel: 'Undo' },
  { message: 'Network error. Please try again.' },
  { message: 'Export complete', actionLabel: 'View' },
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

export function ToastMultipleExamples() {
  const { show } = useToast();
  const [lastAction, setLastAction] = useState('');

  return (
    <ToastStage>
      <VStack gap="sm">
        <Text variant="label" color="textSecondary">
          Common toast patterns
        </Text>
        {TOASTS.map(({ message, actionLabel }) => (
          <Button
            key={message}
            title={`Show: "${message}"`}
            variant="outline"
            onPress={() =>
              show({ message, actionLabel, onAction: () => setLastAction(actionLabel ?? '') })
            }
          />
        ))}
        {lastAction !== '' && (
          <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
            Pressed: {lastAction}
          </Text>
        )}
      </VStack>
    </ToastStage>
  );
}

import { useState } from 'react';
import { Pressable } from 'react-native';
import { HStack, PaginationDots, Text, useTheme, VStack } from '@polprog/native-ui';

const STEP_COUNT = 5;

function StepButton({ label, onPress }: { label: string; onPress: () => void }) {
  const theme = useTheme();

  return (
    <Pressable
      onPress={onPress}
      style={{
        paddingVertical: 8,
        paddingHorizontal: 14,
        borderRadius: 8,
        backgroundColor: theme.colors.surfaceSecondary,
      }}
    >
      <Text variant="bodySmall">{label}</Text>
    </Pressable>
  );
}

export function PaginationDotsInteractiveStepper() {
  const [current, setCurrent] = useState(0);

  return (
    <VStack gap="md" style={{ alignItems: 'center' }}>
      <PaginationDots count={STEP_COUNT} current={current} />
      <HStack gap="sm">
        <StepButton label="◀ Prev" onPress={() => setCurrent((step) => Math.max(0, step - 1))} />
        <StepButton
          label="Next ▶"
          onPress={() => setCurrent((step) => Math.min(STEP_COUNT - 1, step + 1))}
        />
      </HStack>
    </VStack>
  );
}

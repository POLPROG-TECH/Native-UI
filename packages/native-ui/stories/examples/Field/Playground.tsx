import { useState } from 'react';
import { Field, type FieldProps, Slider, Text, VStack } from '@polprog/native-ui';

const MAX_VOLUME = 100;
const LOUD = 80;

export function FieldPlayground(props: Partial<Omit<FieldProps, 'children'>>) {
  const [volume, setVolume] = useState(40);
  const isLoud = volume > LOUD;

  return (
    <VStack gap="sm" style={{ maxWidth: 360 }}>
      <Field
        label="Volume"
        hint="Applies to notifications"
        error={isLoud ? `Keep it at ${LOUD} or less` : undefined}
        {...props}
      >
        {(controlProps) => (
          <Slider
            {...controlProps}
            value={volume}
            onValueChange={setVolume}
            maximumValue={MAX_VOLUME}
            step={5}
          />
        )}
      </Field>
      <Text variant="caption" color="textSecondary">
        Volume: {volume}
      </Text>
    </VStack>
  );
}

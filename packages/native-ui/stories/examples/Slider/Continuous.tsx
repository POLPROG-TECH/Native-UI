import { useState } from 'react';
import { Slider, Text, VStack } from '@polprog/native-ui';

export function SliderContinuous() {
  const [opacity, setOpacity] = useState(0.5);

  return (
    <VStack gap="sm">
      <Slider
        accessibilityLabel="Opacity"
        value={opacity}
        onValueChange={setOpacity}
        formatValue={(value) => value.toFixed(2)}
      />
      <Text variant="caption" color="textTertiary">
        Opacity: {opacity.toFixed(2)}
      </Text>
    </VStack>
  );
}

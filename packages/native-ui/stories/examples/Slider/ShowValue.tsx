import { useState } from 'react';
import { Slider, VStack } from '@polprog/native-ui';

const degrees = (value: number) => `${value} °C`;

export function SliderShowValue() {
  const [temperature, setTemperature] = useState(21);

  return (
    <VStack gap="sm" style={{ paddingTop: 40 }}>
      <Slider
        accessibilityLabel="Temperature"
        value={temperature}
        onValueChange={setTemperature}
        minimumValue={16}
        maximumValue={28}
        step={0.5}
        formatValue={degrees}
        showValue
      />
    </VStack>
  );
}

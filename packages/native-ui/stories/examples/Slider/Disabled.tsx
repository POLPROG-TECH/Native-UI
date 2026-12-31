import { useState } from 'react';
import { Slider, Text, VStack } from '@polprog/native-ui';

const percent = (value: number) => `${value}%`;

export function SliderDisabled() {
  const [volume, setVolume] = useState(40);

  return (
    <VStack gap="sm">
      <Slider
        accessibilityLabel="Volume"
        value={volume}
        onValueChange={setVolume}
        maximumValue={100}
        step={5}
        formatValue={percent}
        disabled
      />
      <Text variant="caption" color="textTertiary">
        Volume: {percent(volume)}
      </Text>
    </VStack>
  );
}

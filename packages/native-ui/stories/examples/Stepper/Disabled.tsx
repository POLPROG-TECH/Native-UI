import { useState } from 'react';
import { HStack, Stepper, Text } from '@polprog/native-ui';

export function StepperDisabled() {
  const [guests, setGuests] = useState(2);

  return (
    <HStack gap="md" align="center">
      <Text>Guests</Text>
      <Stepper
        accessibilityLabel="Guests"
        value={guests}
        onChange={setGuests}
        min={1}
        max={4}
        testID="guests"
        disabled
      />
    </HStack>
  );
}

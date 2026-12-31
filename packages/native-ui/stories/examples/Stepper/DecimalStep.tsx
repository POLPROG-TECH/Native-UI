import { useState } from 'react';
import { Stepper } from '@polprog/native-ui';

export function StepperDecimalStep() {
  const [weight, setWeight] = useState(2.5);

  return (
    <Stepper
      accessibilityLabel="Weight"
      value={weight}
      onChange={setWeight}
      step={0.5}
      max={10}
      formatValue={(value) => `${value.toFixed(1)} kg`}
    />
  );
}

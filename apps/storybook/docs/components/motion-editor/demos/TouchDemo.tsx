import { Button, Slider, Stepper, VStack } from '@polprog/native-ui';
import { useMotionCopy } from '../motionCopy';
import type { DemoProps } from './types';
import { increase, useRoundValue } from './useRoundValue';

const LOW = 25;
const HIGH = 80;
const MIDDLE = 50;
const HIGHEST = 100;
const START_GUESTS = 2;

const otherSide = (amount: number) => (amount > MIDDLE ? LOW : HIGH);

const nothing = () => undefined;

export function TouchDemo({ round }: DemoProps) {
  const { demo } = useMotionCopy();
  const [amount, setAmount] = useRoundValue<number>(round, LOW, otherSide);
  const [guests, setGuests] = useRoundValue(round, START_GUESTS, increase);

  return (
    <VStack gap="md">
      <Slider
        accessibilityLabel={demo.amount}
        value={amount}
        maximumValue={HIGHEST}
        onValueChange={setAmount}
      />
      <Stepper accessibilityLabel={demo.guests} value={guests} max={HIGHEST} onChange={setGuests} />
      <Button title={demo.hold} variant="secondary" onPress={nothing} />
    </VStack>
  );
}

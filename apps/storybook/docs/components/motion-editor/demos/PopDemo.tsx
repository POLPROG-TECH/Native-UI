import { Badge, Checkbox, HStack, PinInput, Text, VStack } from '@polprog/native-ui';
import { useMotionCopy } from '../motionCopy';
import type { DemoProps } from './types';
import { flip, increase, useRoundValue } from './useRoundValue';

const CODE = '4207';
const FIRST_COUNT = 3;

const fillOrClear = (typed: string) => (typed === '' ? CODE : '');

export function PopDemo({ round }: DemoProps) {
  const { demo } = useMotionCopy();
  const [isDone, setDone] = useRoundValue(round, false, flip);
  const [unread] = useRoundValue(round, FIRST_COUNT, increase);
  const [typed, setTyped] = useRoundValue<string>(round, '', fillOrClear);

  return (
    <VStack gap="md">
      <HStack justify="space-between" align="center">
        <Checkbox label={demo.done} checked={isDone} onChange={setDone} />
        <HStack gap="sm" align="center">
          <Text>{demo.unread}</Text>
          <Badge count={unread} />
        </HStack>
      </HStack>
      <PinInput
        accessibilityLabel={demo.code}
        length={CODE.length}
        value={typed}
        onChangeText={setTyped}
      />
    </VStack>
  );
}

import { Accordion, ProgressBar, Text, VStack } from '@polprog/native-ui';
import { useMotionCopy } from '../motionCopy';
import type { DemoProps } from './types';
import { flip, useRoundValue } from './useRoundValue';

const LITTLE = 0.3;
const MUCH = 0.85;

const otherShare = (share: number) => (share === LITTLE ? MUCH : LITTLE);

export function GrowDemo({ round }: DemoProps) {
  const { demo } = useMotionCopy();
  const [share] = useRoundValue(round, LITTLE, otherShare);
  const [isOpen, setOpen] = useRoundValue(round, false, flip);

  return (
    <VStack gap="md">
      <VStack gap="sm">
        <Text variant="label">{demo.progress}</Text>
        <ProgressBar value={share} accessibilityLabel={demo.progress} />
      </VStack>
      <Accordion title={demo.question} expanded={isOpen} onExpandedChange={setOpen}>
        <Text color="textSecondary">{demo.answer}</Text>
      </Accordion>
    </VStack>
  );
}

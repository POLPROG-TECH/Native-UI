import { AnimatedList, ListItem, SegmentedControl, VStack } from '@polprog/native-ui';
import { useMotionCopy } from '../motionCopy';
import type { DemoProps } from './types';
import { useRoundValue } from './useRoundValue';

const same = (text: string) => text;

export function SlideDemo({ round }: DemoProps) {
  const { demo } = useMotionCopy();
  const { periods, tasks } = demo;
  const [step, setStep] = useRoundValue(round, 0, (current) => (current + 1) % periods.length);
  const ordered = [...tasks.slice(step), ...tasks.slice(0, step)];

  return (
    <VStack gap="md">
      <SegmentedControl
        accessibilityLabel={demo.period}
        options={periods.map((label, index) => ({ label, value: String(index) }))}
        value={String(step)}
        onChange={(value) => setStep(Number(value))}
      />
      <AnimatedList
        data={ordered}
        keyExtractor={same}
        renderItem={(task) => <ListItem title={task} omitSpacing />}
      />
    </VStack>
  );
}

import { useState, type ReactNode } from 'react';
import {
  Accordion,
  Button,
  Card,
  Modal,
  NativeUIProvider,
  SegmentedControl,
  Slider,
  Text,
  useTheme,
  VStack,
  type MotionConfig,
} from '@polprog/native-ui';

const SIDES = [
  { value: 'left', label: 'Left' },
  { value: 'right', label: 'Right' },
];

const timesFaster = (speed: number) => `${speed}×`;

interface LumenProps {
  motion?: MotionConfig;
  children: ReactNode;
}

function Lumen({ motion, children }: LumenProps) {
  const { isDark, labels, locale, reduceAnimations } = useTheme();
  const colorMode = isDark ? 'dark' : 'light';

  return (
    <NativeUIProvider
      config={{ theme: 'lumen', motion, colorMode, labels, locale, reduceAnimations }}
    >
      {children}
    </NativeUIProvider>
  );
}

function Sample() {
  const [side, setSide] = useState('left');
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Card>
      <VStack gap="md">
        <SegmentedControl
          options={SIDES}
          value={side}
          onChange={setSide}
          accessibilityLabel="Side"
        />
        <Accordion title="Delivery">
          <Text>Two working days, free above 200.</Text>
        </Accordion>
        <Button title="Open a dialog" onPress={() => setIsOpen(true)} />
      </VStack>
      <Modal visible={isOpen} onClose={() => setIsOpen(false)} title="The same spring">
        <Button title="Close" onPress={() => setIsOpen(false)} />
      </Modal>
    </Card>
  );
}

export function MotionTuning() {
  const [speed, setSpeed] = useState(1);
  const [bounce, setBounce] = useState(0.2);

  return (
    <Lumen>
      <VStack gap="md" style={{ maxWidth: 420 }}>
        <Text variant="label">Speed: {timesFaster(speed)}</Text>
        <Slider
          accessibilityLabel="Speed"
          value={speed}
          onValueChange={setSpeed}
          minimumValue={0.25}
          maximumValue={2}
          step={0.25}
          formatValue={timesFaster}
          showValue
        />
        <Text variant="label">Bounce: {bounce}</Text>
        <Slider
          accessibilityLabel="Bounce"
          value={bounce}
          onValueChange={setBounce}
          minimumValue={0}
          maximumValue={0.6}
          step={0.1}
          showValue
        />
        <Lumen motion={{ speed, bounce }}>
          <Sample />
        </Lumen>
      </VStack>
    </Lumen>
  );
}

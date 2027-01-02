import {
  Chip,
  configureGestures,
  HeaderBar,
  HStack,
  ScreenContainer,
  Switch,
  Text,
  useTheme,
  VStack,
} from '@polprog/native-ui';
import { gestureHandler } from '@polprog/native-ui/gesture-handler';
import { useEffect, useState } from 'react';
import { useAndroidBack } from '../products/shared/useAndroidBack';
import { useBusyJavaScript } from './busyJavaScript';
import { SCENES } from './scenes';

const [FIRST_SCENE] = SCENES;

/** The scene has to start again: what follows the finger is chosen when it is drawn. */
function useEngine() {
  const [isNative, setNative] = useState(true);

  /* The choice holds for the whole app, so the rest of it gets its engine back. */
  useEffect(() => () => configureGestures(gestureHandler), []);

  const choose = (next: boolean) => {
    configureGestures(next ? gestureHandler : undefined);
    setNative(next);
  };

  return { isNative, choose };
}

function BusySwitch() {
  const [isBusy, setBusy] = useState(false);

  useBusyJavaScript(isBusy);

  return (
    <Switch
      label="Busy JavaScript"
      subtitle="Blocks it for 80 of every 100 ms"
      value={isBusy}
      onValueChange={setBusy}
      testID="perf-busy"
    />
  );
}

/** Not wrapped in a scroll view, so nothing but the measured component moves. */
export function PerformanceScreen({ onBack }: { onBack: () => void }) {
  const theme = useTheme();
  const [scene, setScene] = useState(FIRST_SCENE);
  const { isNative, choose } = useEngine();

  useAndroidBack(onBack);

  if (!scene) {
    return null;
  }

  return (
    <ScreenContainer edges={['top', 'bottom']} testID="performance">
      <HeaderBar title="Performance" onBack={onBack} />
      <VStack gap="lg" style={{ paddingTop: theme.spacing.md }}>
        <HStack gap="sm" style={{ flexWrap: 'wrap' }}>
          {SCENES.map((item) => (
            <Chip
              key={item.id}
              label={item.title}
              selected={item.id === scene.id}
              onPress={() => setScene(item)}
              testID={`perf-scene-${item.id}`}
            />
          ))}
        </HStack>
        <Switch
          label="Gesture Handler"
          subtitle="Off: the built-in gestures in JavaScript"
          value={isNative}
          onValueChange={choose}
          testID="perf-engine"
        />
        <BusySwitch />
        <Text variant="bodySmall">Run scripts/measure-motion.mjs to measure every scene.</Text>
        <scene.Content key={`${scene.id}-${isNative}`} />
      </VStack>
    </ScreenContainer>
  );
}

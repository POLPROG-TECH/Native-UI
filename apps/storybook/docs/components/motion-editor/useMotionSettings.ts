import { useCallback, useState } from 'react';
import type { MotionKind, MotionPreset } from '@polprog/native-ui';
import { DEFAULT_MOTION, settingsOfPreset, type MotionSettings } from './motionSettings';

export function useMotionSettings() {
  const [settings, setSettings] = useState<MotionSettings>(DEFAULT_MOTION);
  const choosePreset = useCallback(
    (preset: MotionPreset) => setSettings(settingsOfPreset(preset)),
    [],
  );
  const setSpeed = useCallback(
    (speed: number) => setSettings((current) => ({ ...current, speed })),
    [],
  );
  const setBounce = useCallback(
    (kind: MotionKind, bounce: number) =>
      setSettings((current) => ({ ...current, bounce: { ...current.bounce, [kind]: bounce } })),
    [],
  );
  const reset = useCallback(() => setSettings(DEFAULT_MOTION), []);

  return { settings, choosePreset, setSpeed, setBounce, reset };
}

export type MotionActions = Omit<ReturnType<typeof useMotionSettings>, 'settings'>;
